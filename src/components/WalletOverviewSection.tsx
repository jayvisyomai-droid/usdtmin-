import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Lock,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { FALLBACK_NETWORKS } from '../data/verifiedAppData';
import type { PublicPlatformState } from '../types/app';

interface WalletOverviewSectionProps {
  platformState: PublicPlatformState;
  onRefresh: () => void;
}

const EXPLORERS: Record<string, string> = {
  ETH: 'Etherscan',
  BSC: 'BscScan',
  POL: 'PolygonScan',
  TRX: 'TronScan',
  SOL: 'Solscan',
};

export const WalletOverviewSection: React.FC<WalletOverviewSectionProps> = ({
  platformState,
  onRefresh,
}) => {
  const { status, healthOk, withdrawalConfig, errorMessage, lastCheckedAt } = platformState;

  const isLoading = status === 'loading';
  const networks = withdrawalConfig?.networks ?? FALLBACK_NETWORKS;
  const minWithdrawal = withdrawalConfig?.min_withdrawal ?? 2.5;
  const fee = withdrawalConfig?.fee ?? 1.0;
  const withdrawalsEnabled = withdrawalConfig?.withdrawals_enabled ?? false;
  const revenueReconciled = withdrawalConfig?.revenue_reconciled ?? false;
  const legalChecksComplete = withdrawalConfig?.legal_checks_complete ?? false;

  return (
    <section id="wallet" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-2">
              WALLET &amp; COMPLIANCE GATE
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Wallet Overview &amp; Live Public Policy Status
            </h2>
            <p className="text-sm sm:text-base text-[#9AA8B5] mt-2">
              Live policy status fetched directly from the public non-authenticated backend
              endpoints <code className="text-[#F5F7FA]">GET /api/v1/health</code> and{' '}
              <code className="text-[#F5F7FA]">GET /api/v1/withdrawals/config</code>.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111A22] border border-[#22303D] text-xs font-bold text-[#F5F7FA] hover:border-[#00D69A]/55 disabled:opacity-60 transition cursor-pointer self-start md:self-auto"
          >
            <RefreshCw className={`w-4 h-4 text-[#00D69A] ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Syncing Policy...' : 'Refresh Live Policy'}</span>
          </button>
        </div>

        {/* Loading / Error / Live Status Banner */}
        {isLoading && (
          <div className="mb-6 rounded-2xl bg-[#111A22] border border-[#22303D] p-5 flex items-center gap-3 text-sm text-[#9AA8B5]">
            <RefreshCw className="w-5 h-5 text-[#00D69A] animate-spin shrink-0" />
            <span>Querying public health and withdrawal configuration endpoints...</span>
          </div>
        )}

        {!isLoading && errorMessage && (
          <div className="mb-6 rounded-2xl bg-[#111A22] border border-[#F5BD45]/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F5BD45] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-[#F5F7FA]">
                  Public API Unavailable — Verified Specification Fallback Active
                </div>
                <p className="text-xs text-[#9AA8B5] mt-0.5">{errorMessage}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="px-3.5 py-2 rounded-lg bg-[#18232D] border border-[#22303D] text-xs font-bold text-[#F5BD45] hover:border-[#F5BD45] transition cursor-pointer shrink-0"
            >
              Retry Connection
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live Withdrawal Policy & Compliance Gate */}
          <div className="lg:col-span-5 fintech-card p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Wallet className="w-5 h-5 text-[#00D69A]" />
                  <h3 className="text-lg font-bold text-[#F5F7FA]">Live Policy State</h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    withdrawalsEnabled
                      ? 'bg-[#00D69A]/15 border-[#00D69A]/45 text-[#00D69A]'
                      : 'bg-[#F5BD45]/12 border-[#F5BD45]/40 text-[#F5BD45]'
                  }`}
                >
                  {withdrawalsEnabled ? (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>{withdrawalsEnabled ? 'WITHDRAWALS OPEN' : 'WITHDRAWALS DISABLED'}</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    label: 'Backend Health (`/api/v1/health`)',
                    ok: healthOk,
                    text: healthOk ? 'Status: ok' : 'Offline / Fallback',
                  },
                  {
                    label: 'Revenue Reconciliation Gate',
                    ok: revenueReconciled,
                    text: revenueReconciled ? 'Reconciled' : 'Pending Reconciliation',
                  },
                  {
                    label: 'Legal & Policy Verification',
                    ok: legalChecksComplete,
                    text: legalChecksComplete ? 'Verified' : 'Pending Verification',
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl bg-[#18232D] border border-[#22303D] px-4 py-3 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[#9AA8B5]">{row.label}</span>
                    <span
                      className={`font-bold ${row.ok ? 'text-[#00D69A]' : 'text-[#F5BD45]'}`}
                    >
                      {row.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3.5">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#9AA8B5]">
                    Min Withdrawal
                  </div>
                  <div className="text-lg font-bold font-mono-tabular text-[#F5F7FA] mt-0.5">
                    {minWithdrawal.toFixed(2)} USDT
                  </div>
                </div>
                <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3.5">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#9AA8B5]">
                    Network Fee
                  </div>
                  <div className="text-lg font-bold font-mono-tabular text-[#00AFA0] mt-0.5">
                    {fee.toFixed(2)} USDT
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#22303D] text-[11px] text-[#9AA8B5] leading-relaxed">
              {lastCheckedAt ? `Last verified from API: ${lastCheckedAt}. ` : ''}
              When compliance gates are closed, converted USDT and Super Coins remain tracked in
              each user&apos;s internal ledger with zero guaranteed payout obligations.
            </div>
          </div>

          {/* Supported Networks & Manual Review Workflow */}
          <div className="lg:col-span-7 fintech-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-lg font-bold text-[#F5F7FA]">
                  Supported Payout Networks (When Enabled)
                </h3>
                <span className="text-xs text-[#9AA8B5]">{networks.length} Networks</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {networks.map((net) => (
                  <div
                    key={net.id}
                    className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F5F7FA] truncate">
                        {net.full_name}
                      </div>
                      <div className="text-xs text-[#9AA8B5] mt-0.5 tabular-nums">
                        Min {net.min_withdrawal.toFixed(2)} USDT · Fee {net.fee.toFixed(2)} USDT
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#00AFA0] shrink-0">
                      <ExternalLink className="w-3 h-3" />
                      {EXPLORERS[net.id] ?? 'Explorer'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#00D69A] uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Manual Audit &amp; Refund Safeguards</span>
              </div>
              <p className="text-xs text-[#9AA8B5] leading-relaxed">
                Eligible requests enter <strong className="text-[#F5F7FA]">PENDING</strong> review,
                require manual admin verification with an on-chain Transaction Hash (TxHash) on{' '}
                <strong className="text-[#F5F7FA]">COMPLETED</strong>, or automatically refund the
                full deducted USDT amount back to the user&apos;s balance if{' '}
                <strong className="text-[#F5F7FA]">REJECTED</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
