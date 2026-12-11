import React from 'react';
import { Bolt, Clock, Globe2, Lock, Server, ShieldCheck } from 'lucide-react';
import {
  MINING_CONSTANTS,
  MINING_PLAN_SPECS,
  REGIONAL_TIERS,
} from '../data/verifiedAppData';

export const MiningFeaturesSection: React.FC = () => {
  return (
    <section id="mining" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-2">
            MINING ENGINE
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
            Server-Authoritative 4-Hour Mining &amp; 2X Speed Boosters
          </h2>
          <p className="text-sm sm:text-base text-[#9AA8B5] mt-2 leading-relaxed">
            Every mining session runs strictly in UTC on the FastAPI backend—never on local device
            CPU/GPU hardware. Sessions and boosters verify ad impressions, enforce daily UTC caps,
            and settle earned Super Coins atomically.
          </p>
        </div>

        {/* Core Mining Mechanics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          <article className="fintech-card p-6">
            <div className="w-11 h-11 rounded-xl bg-[#00D69A]/15 border border-[#00D69A]/35 flex items-center justify-center text-[#00D69A] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F7FA]">4-Hour Server Sessions</h3>
            <p className="text-sm text-[#9AA8B5] mt-2 leading-relaxed">
              Each session runs for {MINING_CONSTANTS.sessionDurationSeconds.toLocaleString()} seconds
              (4 hours) upon completing a verified rewarded ad, capped at{' '}
              {MINING_CONSTANTS.dailySessionLimit} sessions per UTC day.
            </p>
            <div className="mt-4 pt-4 border-t border-[#22303D] flex items-center justify-between text-xs">
              <span className="text-[#9AA8B5]">Settlement</span>
              <span className="font-semibold text-[#00D69A]">Automatic UTC Expiry</span>
            </div>
          </article>

          <article className="fintech-card p-6 border-[#00AFA0]/35">
            <div className="w-11 h-11 rounded-xl bg-[#00AFA0]/15 border border-[#00AFA0]/35 flex items-center justify-center text-[#00AFA0] mb-4">
              <Bolt className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F7FA]">Dedicated 2X Booster</h3>
            <p className="text-sm text-[#9AA8B5] mt-2 leading-relaxed">
              While a session is active, unlock a 2X speed window for{' '}
              {MINING_CONSTANTS.boosterDurationLabel.toLowerCase()} (3,600s). Includes a{' '}
              {MINING_CONSTANTS.boosterCooldownLabel.toLowerCase()} cooldown and a limit of{' '}
              {MINING_CONSTANTS.dailyBoosterLimit} boosters per UTC day.
            </p>
            <div className="mt-4 pt-4 border-t border-[#22303D] flex items-center justify-between text-xs">
              <span className="text-[#9AA8B5]">Speed Multiplier</span>
              <span className="font-semibold text-[#00AFA0]">2.00× Window</span>
            </div>
          </article>

          <article className="fintech-card p-6 md:col-span-2 lg:col-span-1">
            <div className="w-11 h-11 rounded-xl bg-[#F5BD45]/15 border border-[#F5BD45]/35 flex items-center justify-center text-[#F5BD45] mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F7FA]">Budget &amp; Anti-Fraud Guardrails</h3>
            <p className="text-sm text-[#9AA8B5] mt-2 leading-relaxed">
              The backend enforces <code className="text-[#F5F7FA]">TotalRewardLiability ≤ ApprovedRewardBudget</code>,
              rejects duplicate ad transaction IDs, ignores client clock manipulation, and logs
              risk signals without unfair auto-bans.
            </p>
            <div className="mt-4 pt-4 border-t border-[#22303D] flex items-center justify-between text-xs">
              <span className="text-[#9AA8B5]">Device Drain</span>
              <span className="font-semibold text-[#F5BD45]">Zero Local Hashing</span>
            </div>
          </article>
        </div>

        {/* Mining Plans & Regional Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Multi-Plan Rig Configs */}
          <div className="lg:col-span-6 fintech-card p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <Server className="w-5 h-5 text-[#00D69A]" />
                <h3 className="text-base sm:text-lg font-bold text-[#F5F7FA]">
                  Configured Virtual Rig Profiles
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#9AA8B5] px-2.5 py-1 rounded-lg bg-[#18232D] border border-[#22303D]">
                Simulated Rates
              </span>
            </div>

            <div className="space-y-3">
              {MINING_PLAN_SPECS.map((plan) => (
                <div
                  key={plan.planType}
                  className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#F5F7FA]">{plan.planName}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00D69A]/15 text-[#00D69A]">
                        {plan.planType}
                      </span>
                    </div>
                    <div className="text-xs text-[#9AA8B5] mt-1">
                      Duration: {plan.durationHours}h · Loyalty Base: {plan.loyaltyMultiplier}
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="text-sm font-bold text-[#00D69A] font-mono-tabular">
                      {plan.hashrate}
                    </div>
                    <div className="text-[11px] text-[#9AA8B5] font-mono-tabular">
                      {plan.baseRate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Country Tier Baselines */}
          <div className="lg:col-span-6 fintech-card p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <Globe2 className="w-5 h-5 text-[#00AFA0]" />
                <h3 className="text-base sm:text-lg font-bold text-[#F5F7FA]">
                  Admin-Configured Regional Tier Baselines
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#9AA8B5]">
                <Lock className="w-3 h-3 text-[#F5BD45]" />
                Budget Capped
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#22303D] text-[11px] uppercase tracking-wider text-[#9AA8B5]">
                    <th className="py-2.5 pr-3">Tier</th>
                    <th className="py-2.5 pr-3">Regions</th>
                    <th className="py-2.5 pr-3">4H Baseline</th>
                    <th className="py-2.5">Task / Spin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22303D]">
                  {REGIONAL_TIERS.map((tier) => (
                    <tr key={tier.tier}>
                      <td className="py-3 pr-3 font-bold text-[#F5F7FA] whitespace-nowrap">
                        {tier.tier}
                        <span className="block text-[10px] font-semibold text-[#00AFA0]">
                          {tier.multiplier}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-[#9AA8B5] text-xs">{tier.countries}</td>
                      <td className="py-3 pr-3 font-mono-tabular font-bold text-[#F5BD45] whitespace-nowrap">
                        {tier.sessionCoins4h} SC
                        <span className="block text-[10px] text-[#9AA8B5] font-normal">
                          +{tier.boosterCoins} SC boost
                        </span>
                      </td>
                      <td className="py-3 font-mono-tabular text-[#00D69A] whitespace-nowrap">
                        {tier.dailyTaskCoins} SC / {tier.luckySpinExpected} SC
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[#9AA8B5] mt-3 leading-relaxed">
              Baselines shown reflect default server tier settings and may be adjusted dynamically by
              platform administrators based on verified ad revenue pools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
