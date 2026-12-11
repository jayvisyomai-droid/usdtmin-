import React, { useState } from 'react';
import {
  Bolt,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Gamepad2,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface ScreenSlide {
  id: string;
  title: string;
  subtitle: string;
  routeHint: string;
  badge: string;
}

const SCREENS: ScreenSlide[] = [
  {
    id: 'splash',
    title: 'Splash & Cloud Onboarding',
    subtitle: 'Branded startup verification, JWT session restore, and 3-slide onboarding flow.',
    routeHint: 'SplashView / OnboardingView',
    badge: 'AUTH & INIT',
  },
  {
    id: 'home',
    title: 'Home Balance & Quick Hub',
    subtitle: 'HeroBalanceCard, today’s mining summary, 2X booster card, and quick actions.',
    routeHint: 'HomeView',
    badge: 'HOME LEDGER',
  },
  {
    id: 'mining',
    title: '4H Mining Console',
    subtitle: 'Circular UTC countdown timer, 1X/2X speed tracking, and session history.',
    routeHint: 'MiningView',
    badge: 'MINING ENGINE',
  },
  {
    id: 'rewards',
    title: 'Daily Streak Check-In',
    subtitle: '7-day streak progress bar, 2-ad verification steps, and 100-day check-in cards.',
    routeHint: 'RewardsView',
    badge: 'STREAK BONUS',
  },
  {
    id: 'games',
    title: 'Bonus Games & Lucky Spin',
    subtitle: 'Unified Game Credits across Mines (5×5), Tower Rush, Chicken Road, and Lucky Spin.',
    routeHint: 'BonusView / LuckySpinView',
    badge: 'ARCADE HUB',
  },
  {
    id: 'wallet',
    title: 'Wallet & Super Coins Converter',
    subtitle: '100,000 SC = 1.00 USDT estimator, minimum progress bar, and compliance gate.',
    routeHint: 'WalletView / ConverterView',
    badge: 'PORTFOLIO',
  },
];

export const AppGallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? SCREENS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === SCREENS.length - 1 ? 0 : i + 1));

  const current = SCREENS[activeIndex];

  return (
    <section id="screenshots" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-2">
              APP SCREENSHOTS GALLERY
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Inside the Flutter Mobile Interface
            </h2>
            <p className="text-sm sm:text-base text-[#9AA8B5] mt-2">
              Visual mockups faithfully derived from the verified Flutter screens (`lib/views/`)
              using exact <code className="text-[#F5F7FA]">AppColors</code> tokens and layouts.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous app screen"
              className="p-2.5 rounded-xl bg-[#111A22] border border-[#22303D] text-[#F5F7FA] hover:border-[#00D69A] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next app screen"
              className="p-2.5 rounded-xl bg-[#111A22] border border-[#22303D] text-[#F5F7FA] hover:border-[#00D69A] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Featured Gallery + Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Screen List Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {SCREENS.map((scr, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl p-4 border transition cursor-pointer ${
                    active
                      ? 'bg-[#111A22] border-[#00D69A] shadow-[0_0_24px_rgba(0,214,154,0.1)]'
                      : 'bg-[#111A22]/60 border-[#22303D] hover:border-[#00D69A]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#F5F7FA]">{scr.title}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        active
                          ? 'bg-[#00D69A]/15 text-[#00D69A]'
                          : 'bg-[#18232D] text-[#9AA8B5]'
                      }`}
                    >
                      {scr.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#9AA8B5] mt-1 leading-relaxed">{scr.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Interactive Device Mockup Frame */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full max-w-87.5 rounded-[30px] bg-[#080D12] border-2 border-[#22303D] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#9AA8B5] mb-3 pb-2 border-b border-[#22303D]">
                <span className="inline-flex items-center gap-1.5 text-[#00D69A]">
                  <Smartphone className="w-3.5 h-3.5" />
                  {current.routeHint}
                </span>
                <span className="text-[#F5BD45]">DEMO PREVIEW</span>
              </div>

              <div className="min-h-95 flex flex-col justify-between">
                {current.id === 'splash' && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-5">
                    <BrandLogo size="lg" />
                    <div>
                      <div className="text-lg font-bold tracking-[0.18em] text-[#F5F7FA]">
                        USDT MINING
                      </div>
                      <div className="text-[10px] font-semibold tracking-[0.16em] text-[#9AA8B5] mt-1">
                        CLOUD REWARDS &amp; LEDGER
                      </div>
                    </div>
                    <div className="w-40 h-1 rounded-full bg-[#18232D] overflow-hidden">
                      <div className="w-4/5 h-full bg-[#00D69A]" />
                    </div>
                    <div className="text-xs text-[#00D69A] font-medium">
                      Verifying account ledger...
                    </div>
                  </div>
                )}

                {current.id === 'home' && (
                  <div className="space-y-3 py-1">
                    <div className="rounded-xl bg-[#111A22] border border-[#00D69A]/35 p-3.5">
                      <div className="text-[10px] font-bold text-[#9AA8B5]">SUPER COINS BALANCE</div>
                      <div className="text-2xl font-bold text-[#F5F7FA] mt-1 tabular-nums">
                        24,650 <span className="text-sm text-[#F5BD45]">SC</span>
                      </div>
                      <div className="text-xs font-semibold text-[#00D69A] mt-0.5 tabular-nums">
                        Est. USDT Equivalent: $0.24650
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-3">
                        <Coins className="w-4 h-4 text-[#00D69A] mb-1" />
                        <div className="text-xs font-bold text-[#F5F7FA]">48.75 SC</div>
                        <div className="text-[10px] text-[#9AA8B5]">Today&apos;s Mining</div>
                      </div>
                      <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-3">
                        <Wallet className="w-4 h-4 text-[#00AFA0] mb-1" />
                        <div className="text-xs font-bold text-[#F5F7FA]">$0.2465</div>
                        <div className="text-[10px] text-[#9AA8B5]">Wallet Balance</div>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3 text-xs text-[#9AA8B5]">
                      Quick Actions: Games · 4H Mine · 2X Boost · Spin
                    </div>
                  </div>
                )}

                {current.id === 'mining' && (
                  <div className="space-y-3 py-1">
                    <div className="rounded-2xl bg-[#111A22] border border-[#00D69A]/40 p-4 text-center space-y-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#00D69A]/15 text-[#00D69A] text-[10px] font-bold">
                        ACTIVE · 2X BOOST
                      </span>
                      <div className="text-2xl font-mono-tabular font-bold text-[#F5F7FA]">
                        03:12:44
                      </div>
                      <div className="text-xs text-[#9AA8B5]">Session Yield: 74.20 SC</div>
                    </div>
                    <div className="rounded-xl bg-[#111A22] border border-[#00AFA0]/40 p-3 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-[#00AFA0]">2X BOOSTER</div>
                        <div className="text-xs text-[#F5F7FA]">Remaining 41:18</div>
                      </div>
                      <Bolt className="w-5 h-5 text-[#00AFA0]" />
                    </div>
                  </div>
                )}

                {current.id === 'rewards' && (
                  <div className="space-y-3 py-1">
                    <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-3.5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#F5F7FA]">7-Day Streak Progress</span>
                        <CalendarCheck2 className="w-4 h-4 text-[#00D69A]" />
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                          <div
                            key={d}
                            className={`py-1.5 rounded border ${
                              d <= 2
                                ? 'bg-[#00D69A]/15 border-[#00D69A]/50 text-[#00D69A]'
                                : d === 3
                                  ? 'bg-[#F5BD45]/15 border-[#F5BD45]/50 text-[#F5BD45]'
                                  : 'bg-[#18232D] border-[#22303D] text-[#9AA8B5]'
                            }`}
                          >
                            D{d}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#111A22] border border-[#00D69A]/40 p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-[#F5F7FA]">+46 SC</div>
                        <div className="text-[10px] text-[#9AA8B5]">Day 3 Login Bonus (2 Ads)</div>
                      </div>
                      <span className="px-3 py-1.5 rounded-lg bg-[#00D69A] text-[#031F16] text-[11px] font-bold">
                        Watch 1/2
                      </span>
                    </div>
                  </div>
                )}

                {current.id === 'games' && (
                  <div className="space-y-2.5 py-1">
                    <div className="rounded-xl bg-[#111A22] border border-[#00D69A]/35 p-3 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-[#9AA8B5]">GAME ATTEMPTS</div>
                        <div className="text-sm font-bold text-[#F5F7FA]">1 Free + Ad Credits</div>
                      </div>
                      <Gamepad2 className="w-5 h-5 text-[#00D69A]" />
                    </div>
                    {[
                      { name: 'Mines', tag: '5×5 · 3 MINES', color: '#F5BD45' },
                      { name: 'Tower Rush', tag: '10 FLOORS', color: '#00AFA0' },
                      { name: 'Chicken Road', tag: '16 LANES', color: '#00D69A' },
                    ].map((g) => (
                      <div
                        key={g.name}
                        className="rounded-xl bg-[#111A22] border border-[#22303D] p-3 flex items-center justify-between"
                      >
                        <span className="text-xs font-bold text-[#F5F7FA]">{g.name}</span>
                        <span className="text-[10px] font-bold" style={{ color: g.color }}>
                          {g.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {current.id === 'wallet' && (
                  <div className="space-y-3 py-1">
                    <div className="rounded-xl bg-[#111A22] border border-[#00D69A]/35 p-3.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-[#9AA8B5]">SUPER COINS</span>
                        <ShieldCheck className="w-4 h-4 text-[#F5BD45]" />
                      </div>
                      <div className="text-xl font-bold text-[#F5BD45] tabular-nums">24,650 SC</div>
                      <div className="text-xs text-[#00D69A]">Min 20,000 SC reached</div>
                    </div>
                    <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-3 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#9AA8B5]">Conversion Rate</span>
                        <span className="font-bold text-[#F5F7FA]">100k SC = $1.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9AA8B5]">Min Withdrawal</span>
                        <span className="font-bold text-[#F5F7FA]">2.50 USDT</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-[#22303D] flex items-center justify-between text-[11px] text-[#9AA8B5]">
                  <span>
                    Screen {activeIndex + 1} of {SCREENS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {SCREENS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`View ${s.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex ? 'w-5 bg-[#00D69A]' : 'w-1.5 bg-[#22303D]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
