import React, { useState } from 'react';
import {
  Award,
  CalendarCheck2,
  Coins,
  ListChecks,
  PieChart,
  Share2,
} from 'lucide-react';
import {
  APP_ACHIEVEMENTS,
  DAILY_STREAK_DAYS,
  MINING_CONSTANTS,
} from '../data/verifiedAppData';

export const RewardsAndCheckInSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(3);

  const activeStreak = DAILY_STREAK_DAYS.find((d) => d.day === selectedDay) ?? DAILY_STREAK_DAYS[0];

  return (
    <section id="rewards" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. USDT REWARDS SYSTEM */}
        <div>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-bold tracking-widest uppercase text-[#F5BD45] mb-2">
              USDT REWARDS SYSTEM
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Unified Super Coins Ledger &amp; Revenue-Backed Pool
            </h2>
            <p className="text-sm sm:text-base text-[#9AA8B5] mt-2 leading-relaxed">
              Every app activity—cloud mining sessions, 2X boosters, daily streaks, tasks, Lucky
              Spin, and bonus mini games—credits immutable whole <strong className="text-[#F5F7FA]">Super Coins (SC)</strong>{' '}
              tracked in a single server-verified ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Conversion Mechanics */}
            <div className="lg:col-span-7 fintech-card p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Coins className="w-5 h-5 text-[#F5BD45]" />
                    <h3 className="text-lg font-bold text-[#F5F7FA]">
                      Fixed Internal Conversion Formula
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#00D69A]/15 text-[#00D69A] text-xs font-bold">
                    Idempotent API
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#9AA8B5]">
                      Conversion Rate
                    </div>
                    <div className="text-lg font-bold text-[#F5BD45] tabular-nums mt-1">
                      100,000 SC
                    </div>
                    <div className="text-xs text-[#00D69A]">= $1.00 USDT (sim.)</div>
                  </div>
                  <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#9AA8B5]">
                      Minimum Convert
                    </div>
                    <div className="text-lg font-bold text-[#F5F7FA] tabular-nums mt-1">
                      20,000 SC
                    </div>
                    <div className="text-xs text-[#9AA8B5]">= $0.20 USDT equiv.</div>
                  </div>
                  <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#9AA8B5]">
                      Precision Scale
                    </div>
                    <div className="text-lg font-bold text-[#00AFA0] tabular-nums mt-1">
                      12 Decimals
                    </div>
                    <div className="text-xs text-[#9AA8B5]">ROUND_DOWN safety</div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#9AA8B5] leading-relaxed">
                  Conversions run atomically with row-level database locks and client idempotency
                  keys (<code className="text-[#F5F7FA]">CONV-...</code>) so duplicate taps never
                  credit or debit balances twice.
                </p>
              </div>
            </div>

            {/* Revenue Allocation Split */}
            <div className="lg:col-span-5 fintech-card p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <PieChart className="w-5 h-5 text-[#00D69A]" />
                <h3 className="text-lg font-bold text-[#F5F7FA]">
                  Ad-Revenue Budget Allocation
                </h3>
              </div>
              <div className="space-y-3.5">
                {[
                  {
                    label: 'User Reward Budget Pool',
                    pct: MINING_CONSTANTS.revenueAllocation.rewardSharePct,
                    color: '#00D69A',
                    note: 'Backs all active Super Coins & mining payouts',
                  },
                  {
                    label: 'Platform Operations & Infrastructure',
                    pct: MINING_CONSTANTS.revenueAllocation.operatingSharePct,
                    color: '#00AFA0',
                    note: 'Covers servers, anti-fraud & AdMob SSV verification',
                  },
                  {
                    label: 'Compliance & Safety Reserve',
                    pct: MINING_CONSTANTS.revenueAllocation.reserveSharePct,
                    color: '#F5BD45',
                    note: 'Maintains positive pool solvency buffer',
                  },
                ].map((slice) => (
                  <div key={slice.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#F5F7FA]">{slice.label}</span>
                      <span className="font-mono-tabular font-bold" style={{ color: slice.color }}>
                        {slice.pct}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#18232D] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${slice.pct}%`, backgroundColor: slice.color }}
                      />
                    </div>
                    <div className="text-[11px] text-[#9AA8B5] mt-1">{slice.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. DAILY CHECK-IN & STREAKS */}
        <div id="daily-checkin" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 fintech-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-1">
                  DAILY CHECK-IN
                </div>
                <h3 className="text-xl font-bold text-[#F5F7FA]">
                  7-Day Rolling UTC Streak &amp; 100-Day Milestones
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18232D] border border-[#22303D] text-xs font-semibold text-[#9AA8B5]">
                <CalendarCheck2 className="w-3.5 h-3.5 text-[#00D69A]" />
                2 Verified Ads / Claim
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-5">
              {DAILY_STREAK_DAYS.map((d) => {
                const isSelected = d.day === selectedDay;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedDay(d.day)}
                    className={`rounded-xl p-3 border text-center transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#00D69A]/15 border-[#00D69A] shadow-[0_0_20px_rgba(0,214,154,0.12)]'
                        : 'bg-[#18232D] border-[#22303D] hover:border-[#00D69A]/40'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#F5F7FA]">Day {d.day}</div>
                    <div className="text-xs font-mono-tabular font-bold text-[#00D69A] mt-1">
                      {d.multiplier}
                    </div>
                    <div className="text-[10px] text-[#F5BD45] mt-0.5 tabular-nums">
                      +{d.baselineTier2Coins} SC*
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#00D69A]">
                  Selected: Day {activeStreak.day} Check-In Preview
                </div>
                <p className="text-xs text-[#9AA8B5] mt-1">
                  Grants <strong className="text-[#F5F7FA]">{activeStreak.multiplier}</strong>{' '}
                  loyalty speed multiplier on active mining plans plus{' '}
                  <strong className="text-[#F5BD45]">+{activeStreak.baselineTier2Coins} SC</strong>{' '}
                  (Tier 2 baseline, subject to global reward budget). Resets at 00:00 UTC.
                </p>
              </div>
              <div className="text-[11px] text-[#9AA8B5] shrink-0">
                *40–60 SC baseline range
              </div>
            </div>
          </div>

          {/* 3. TASKS & OFFERS (VERIFIED DAILY TASKS & ACHIEVEMENTS) */}
          <div id="tasks" className="lg:col-span-5 fintech-card p-6 space-y-5">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-[#00AFA0] mb-1">
                DAILY TASKS &amp; ACHIEVEMENTS
              </div>
              <h3 className="text-xl font-bold text-[#F5F7FA]">
                Verified Daily Missions &amp; Milestones
              </h3>
              <p className="text-xs text-[#9AA8B5] mt-1">
                Built-in platform tasks tracked per UTC day (no external third-party CPA offerwalls).
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <ListChecks className="w-5 h-5 text-[#00D69A] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#F5F7FA] truncate">
                      Daily Tasks Check-In (`DAILY_TASKS`)
                    </div>
                    <div className="text-xs text-[#9AA8B5]">
                      1 claim per UTC day · 20–50 SC tier reward
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#00D69A] shrink-0">+SC</span>
              </div>

              <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Share2 className="w-5 h-5 text-[#00AFA0] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#F5F7FA] truncate">
                      Invite Share Challenge (`INVITE_SHARE`)
                    </div>
                    <div className="text-xs text-[#9AA8B5]">
                      Share your invite link 3 times to unlock task credit
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#00AFA0] shrink-0">3 Shares</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#22303D]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F5BD45] uppercase tracking-wider mb-2.5">
                <Award className="w-4 h-4" />
                <span>In-App Achievement Milestones</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {APP_ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-lg bg-[#18232D] border border-[#22303D] p-2.5"
                  >
                    <div className="text-xs font-bold text-[#F5F7FA]">{ach.title}</div>
                    <div className="text-[11px] font-semibold text-[#00D69A] mt-0.5">
                      {ach.reward}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
