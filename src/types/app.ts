export interface NetworkOption {
  id: string;
  name: string;
  full_name: string;
  fee: number;
  min_withdrawal: number;
}

export interface WithdrawalConfigResponse {
  currency: string;
  min_withdrawal: number;
  fee: number;
  withdrawals_enabled: boolean;
  revenue_reconciled: boolean;
  legal_checks_complete: boolean;
  networks: NetworkOption[];
}

export interface HealthResponse {
  status: string;
}

export type PublicApiStatus = 'loading' | 'online' | 'offline';

export interface PublicPlatformState {
  status: PublicApiStatus;
  healthOk: boolean;
  withdrawalConfig: WithdrawalConfigResponse | null;
  errorMessage: string | null;
  lastCheckedAt: string | null;
}

export interface DailyStreakRule {
  day: number;
  multiplier: string;
  baselineTier2Coins: number;
}

export interface RegionalTierInfo {
  tier: string;
  countries: string;
  multiplier: string;
  sessionCoins4h: number;
  boosterCoins: number;
  dailyTaskCoins: number;
  luckySpinExpected: number;
}

export interface MiningPlanSpec {
  planType: string;
  planName: string;
  durationHours: number;
  hashrate: string;
  baseRate: string;
  loyaltyMultiplier: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Simulation' | 'Mining' | 'Rewards' | 'Wallet' | 'Games';
}
