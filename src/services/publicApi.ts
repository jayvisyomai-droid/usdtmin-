import type { HealthResponse, WithdrawalConfigResponse } from '../types/app';

const DEFAULT_API_BASE = '/api/v1';

export function getPublicApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  if (!configured) {
    return DEFAULT_API_BASE;
  }
  const clean = configured.replace(/\/+$/, '');
  return clean.endsWith('/api/v1') ? clean : `${clean}/api/v1`;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 5500): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Fetches ONLY safe public non-authenticated endpoints:
 * - GET /api/v1/health
 * - GET /api/v1/withdrawals/config
 * Never requests or attaches tokens, secrets, or admin endpoints.
 */
export async function fetchPublicPlatformStatus(): Promise<{
  healthOk: boolean;
  withdrawalConfig: WithdrawalConfigResponse | null;
  errorMessage: string | null;
}> {
  const baseUrl = getPublicApiBaseUrl();

  try {
    const [healthRes, withdrawalRes] = await Promise.allSettled([
      fetchJsonWithTimeout<HealthResponse>(`${baseUrl}/health`),
      fetchJsonWithTimeout<WithdrawalConfigResponse>(`${baseUrl}/withdrawals/config`),
    ]);

    const healthOk =
      healthRes.status === 'fulfilled' && healthRes.value?.status?.toLowerCase() === 'ok';

    const withdrawalConfig =
      withdrawalRes.status === 'fulfilled' &&
      withdrawalRes.value &&
      Array.isArray(withdrawalRes.value.networks)
        ? withdrawalRes.value
        : null;

    if (!healthOk && !withdrawalConfig) {
      return {
        healthOk: false,
        withdrawalConfig: null,
        errorMessage: 'Public backend API is currently unreachable. Showing verified specification defaults.',
      };
    }

    if (healthOk && !withdrawalConfig) {
      return {
        healthOk: true,
        withdrawalConfig: null,
        errorMessage: 'API online, but withdrawal policy endpoint did not respond.',
      };
    }

    return {
      healthOk,
      withdrawalConfig,
      errorMessage: null,
    };
  } catch {
    return {
      healthOk: false,
      withdrawalConfig: null,
      errorMessage: 'Unable to reach public API endpoint. Showing verified specification defaults.',
    };
  }
}
