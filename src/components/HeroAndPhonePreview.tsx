import React, { useEffect, useRef, useState } from 'react';
import {
  Bolt,
  CheckCircle2,
  Coins,
  Cpu,
  Eye,
  EyeOff,
  Gamepad2,
  Gift,
  Lock,
  Sparkles,
  Timer,
  Wallet,
} from 'lucide-react';
import { APP_IDENTITY, MINING_CONSTANTS } from '../data/verifiedAppData';
import { BrandLogo } from './BrandLogo';

type DemoTab = 'home' | 'mining' | 'rewards' | 'games' | 'wallet';

function formatHms(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = String(Math.floor(safe / 3600)).padStart(2, '0');
  const m = String(Math.floor((safe % 3600) / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export const HeroAndPhonePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DemoTab>('home');
  const [obscureBalance, setObscureBalance] = useState(false);
  const [demoMiningActive, setDemoMiningActive] = useState(true);
  const [demoBoosterActive, setDemoBoosterActive] = useState(false);
  const [demoRemainingSeconds, setDemoRemainingSeconds] = useState(11420);
  const [demoSessionCoins, setDemoSessionCoins] = useState(48.75);
  const [demoWalletCoins, setDemoWalletCoins] = useState(24650);
  const [converterInput, setConverterInput] = useState<number>(25000);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        const tabs: DemoTab[] = ['home', 'mining', 'rewards', 'games', 'wallet'];
        const idx = Math.min(tabs.length - 1, Math.floor(p * tabs.length));
        const nextTab = tabs[idx];
        setActiveTab((prev) => {
          if (prev === nextTab) return prev;
          const card = railRef.current?.children[idx] as HTMLElement | undefined;
          if (card && railRef.current) {
            const left = card.offsetLeft - (railRef.current.clientWidth - card.offsetWidth) / 2;
            railRef.current.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
          }
          return nextTab;
        });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToTab = (tab: DemoTab) => {
    setActiveTab(tab);
    const tabs: DemoTab[] = ['home', 'mining', 'rewards', 'games', 'wallet'];
    const idx = tabs.indexOf(tab);
    const card = railRef.current?.children[idx] as HTMLElement | undefined;
    if (card && railRef.current) {
      const left = card.offsetLeft - (railRef.current.clientWidth - card.offsetWidth) / 2;
      railRef.current.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetTop =
      el.getBoundingClientRect().top +
      window.scrollY +
      ((idx + 0.15) / tabs.length) * scrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!demoMiningActive) return;
    const id = window.setInterval(() => {
      setDemoRemainingSeconds((prev) => (prev > 1 ? prev - 1 : 14400));
      setDemoSessionCoins((prev) => Number((prev + (demoBoosterActive ? 0.04 : 0.02)).toFixed(2)));
    }, 1000);
    return () => window.clearInterval(id);
  }, [demoMiningActive, demoBoosterActive]);

  const progressRatio = demoMiningActive
    ? Math.min(1, Math.max(0, 1 - demoRemainingSeconds / MINING_CONSTANTS.sessionDurationSeconds))
    : 0;
  const estUsdt = (demoWalletCoins / MINING_CONSTANTS.coinsPerUsd).toFixed(5);
  const convertedPreviewUsdt = (converterInput / MINING_CONSTANTS.coinsPerUsd).toFixed(6);

  return (
    <section
      ref={sectionRef}
      id="dashboard"
      className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]"
    >
      <style>{`
        @keyframes demoTabFadeIn {
          from { opacity: 0; transform: translateY(8px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .demo-tab-enter {
          animation: demoTabFadeIn 0.35s cubic-bezier(0.2, 0.9, 0.25, 1) both;
        }
      `}</style>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5BD45]/12 border border-[#F5BD45]/35 text-[11px] font-bold tracking-wider uppercase text-[#F5BD45] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Demo Workbench · Clearly Labeled Sample Data</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Live-Style App Dashboard Preview
            </h2>
            <p className="text-sm sm:text-base text-[#9AA8B5] mt-1.5 max-w-2xl">
              Test-drive the mobile UI, 4-hour session ring, 2X speed booster, and Super Coins
              converter. All metrics displayed in this preview are clearly labeled demo data.
            </p>
          </div>

        </div>

        <div className="mb-8">
          <div
            ref={railRef}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {(
              [
                { id: 'home', label: 'Home Ledger', desc: 'Live SC & USDT balance', icon: Coins },
                { id: 'mining', label: 'Mining Console', desc: '4H timer & 2X booster', icon: Cpu },
                { id: 'rewards', label: 'Daily Streaks', desc: '7-day UTC check-in', icon: Gift },
                { id: 'games', label: 'Bonus Games', desc: 'Mines, Tower & Spin', icon: Gamepad2 },
                { id: 'wallet', label: 'SC Converter', desc: '100,000 SC = 1 USDT', icon: Wallet },
              ] as const
            ).map((tab, idx) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToTab(tab.id)}
                  className={`snap-center snap-always shrink-0 min-w-52 sm:min-w-56 text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#00D69A]/12 border-[#00D69A] shadow-[0_0_24px_rgba(0,214,154,0.16)]'
                      : 'bg-[#111A22] border-[#22303D] hover:border-[#34485B]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        selected ? 'bg-[#00D69A] text-[#041711]' : 'bg-[#18232D] text-[#9AA8B5]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F808F]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className={`text-sm font-bold ${selected ? 'text-[#F5F7FA]' : 'text-[#C8D3DD]'}`}>
                    {tab.label}
                  </div>
                  <div className="text-xs text-[#9AA8B5] mt-0.5">{tab.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Authentic Mobile Device Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-93.75 rounded-[28px] bg-[#080D12] border-2 border-[#22303D] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="mb-2.5 flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#F5BD45]/10 border border-[#F5BD45]/35">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#F5BD45]">
                  DEMO DATA · APP PREVIEW
                </span>
                <span className="text-[10px] font-semibold text-[#9AA8B5]">
                  v{APP_IDENTITY.version}
                </span>
              </div>

              <div className="flex items-center justify-between px-2 py-2.5 border-b border-[#22303D]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo size="sm" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#F5F7FA] truncate">
                      Hello, demo_operator
                    </div>
                    <div className="text-[10px] text-[#9AA8B5]">USDT Cloud Ledger</div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111A22] border border-[#F5BD45]/35">
                  <Coins className="w-3.5 h-3.5 text-[#F5BD45]" />
                  <span className="text-xs font-bold text-[#F5BD45] tabular-nums">
                    {demoWalletCoins.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-2.5 space-y-2.5">
                <div className="rounded-2xl bg-[#111A22] border border-[#00D69A]/30 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold tracking-wider text-[#9AA8B5] uppercase">
                        SUPER COINS BALANCE
                      </span>
                      <button
                        type="button"
                        aria-label={obscureBalance ? 'Show demo balance' : 'Hide demo balance'}
                        onClick={() => setObscureBalance((v) => !v)}
                        className="text-[#9AA8B5] hover:text-[#F5F7FA] cursor-pointer"
                      >
                        {obscureBalance ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#18232D] border border-[#22303D] text-[10px] font-semibold text-[#F5F7FA]">
                      <Lock className="w-2.5 h-2.5 text-[#F5BD45]" />
                      Wallet
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-[#F5F7FA] tabular-nums">
                      {obscureBalance ? '••••••' : demoWalletCoins.toLocaleString()}
                    </span>
                    <span className="text-sm font-bold text-[#F5BD45]">SC</span>
                  </div>
                  <div className="text-xs font-semibold text-[#00D69A] tabular-nums mt-0.5">
                    {obscureBalance
                      ? 'Est. USDT Equivalent: ••••••'
                      : `Est. USDT Equivalent: $${estUsdt}`}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#22303D] text-[10px] text-[#9AA8B5]">
                    100,000 SC = $1.00 est. value subject to verification &amp; terms.
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-2.5">
                    <div className="flex items-center gap-1 text-[9.5px] font-bold text-[#9AA8B5]">
                      <Bolt className="w-3 h-3 text-[#00D69A]" />
                      TODAY&apos;S MINING
                    </div>
                    <div className="text-sm font-bold text-[#F5F7FA] tabular-nums mt-1">
                      {demoSessionCoins.toFixed(2)} SC
                    </div>
                    <div className="text-[10px] text-[#00D69A]">
                      {demoMiningActive ? `Active (${demoBoosterActive ? '2X' : '1X'})` : 'Idle (1/3)'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-2.5">
                    <div className="flex items-center gap-1 text-[9.5px] font-bold text-[#9AA8B5]">
                      <Wallet className="w-3 h-3 text-[#00AFA0]" />
                      WALLET (DEMO)
                    </div>
                    <div className="text-sm font-bold text-[#F5F7FA] tabular-nums mt-1">
                      $0.2465
                    </div>
                    <div className="text-[10px] text-[#9AA8B5]">Min 20,000 SC conv.</div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#111A22] border border-[#00D69A]/30 p-3 flex items-center gap-3">
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle cx="32" cy="32" r="26" fill="none" stroke="#18232D" strokeWidth="5" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke={demoBoosterActive ? '#00AFA0' : '#00D69A'}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={163.36}
                        strokeDashoffset={163.36 * (1 - progressRatio)}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xs font-bold text-[#F5F7FA] tabular-nums">
                        {Math.round(progressRatio * 100)}%
                      </span>
                      <span className="text-[9px] font-bold text-[#00D69A]">
                        {demoBoosterActive ? '2X' : '1X'}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[9.5px] font-bold tracking-wider uppercase text-[#00D69A]">
                      MINING · {demoBoosterActive ? '2X' : '1X'} · SESSIONS 1/3
                    </div>
                    <div className="text-sm font-bold text-[#F5F7FA] mt-0.5">
                      {demoMiningActive ? 'Active Mining' : 'Cloud Mining Idle'}
                    </div>
                    <div className="text-xs font-mono-tabular font-bold text-[#00D69A] mt-0.5">
                      TIME LEFT {formatHms(demoRemainingSeconds)}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#111A22] border border-[#22303D] p-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[9.5px] font-bold text-[#00AFA0] uppercase tracking-wider">
                      2X BOOSTER · {demoBoosterActive ? 'ACTIVE' : 'READY'}
                    </div>
                    <div className="text-[11px] text-[#9AA8B5] truncate">
                      60m 2X Speed via Rewarded Ad
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDemoBoosterActive((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg bg-[#00AFA0] text-[#031F1D] text-[11px] font-bold shrink-0 cursor-pointer hover:brightness-110 transition"
                  >
                    {demoBoosterActive ? '2X ON' : 'TRY 2X'}
                  </button>
                </div>
              </div>

              <div className="mt-1 rounded-2xl bg-[#111A22] border border-[#22303D] p-1.5 grid grid-cols-5 gap-1 text-center">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'mining', label: 'Mining' },
                  { id: 'rewards', label: 'Rewards' },
                  { id: 'games', label: 'Games' },
                  { id: 'wallet', label: 'Wallet' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id as DemoTab)}
                    className={`py-1.5 rounded-xl text-[10px] font-semibold transition-colors cursor-pointer ${activeTab === item.id
                      ? 'bg-[#00D69A]/15 text-[#00D69A]'
                      : 'text-[#9AA8B5] hover:text-[#F5F7FA]'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Workbench + Converter Simulator */}
          <div className="lg:col-span-7 space-y-6">
            <div className="fintech-card p-6">
              {activeTab === 'home' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider uppercase text-[#9AA8B5]">
                        DEMO ACCOUNT LEDGER
                      </span>
                      <h3 className="text-xl font-bold text-[#F5F7FA] mt-0.5">
                        Super Coins &amp; Simulated Portfolio
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5BD45]/12 border border-[#F5BD45]/35 text-[11px] font-bold text-[#F5BD45]">
                      DEMO DATA
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4">
                      <div className="text-xs text-[#9AA8B5]">Demo Super Coins</div>
                      <div className="text-2xl font-bold text-[#F5BD45] tabular-nums mt-1">
                        {demoWalletCoins.toLocaleString()} SC
                      </div>
                      <div className="text-xs text-[#00D69A] mt-1 tabular-nums">
                        ≈ ${estUsdt} est. USDT equivalent
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4">
                      <div className="text-xs text-[#9AA8B5]">Active Session Yield</div>
                      <div className="text-2xl font-bold text-[#F5F7FA] tabular-nums mt-1">
                        {demoSessionCoins.toFixed(2)} SC
                      </div>
                      <div className="text-xs text-[#9AA8B5] mt-1">
                        Speed: {demoBoosterActive ? '2.0x Boosted' : '1.0x Standard'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setDemoMiningActive((v) => !v)}
                      className="px-4 py-2.5 rounded-xl bg-[#00D69A] text-[#041711] text-xs font-bold cursor-pointer hover:brightness-110 transition"
                    >
                      {demoMiningActive ? 'Pause Demo Timer' : 'Resume Demo 4H Session'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoBoosterActive((v) => !v)}
                      className="px-4 py-2.5 rounded-xl bg-[#18232D] border border-[#00AFA0]/45 text-[#00AFA0] text-xs font-bold cursor-pointer hover:bg-[#1e2d3a] transition"
                    >
                      {demoBoosterActive ? 'Disable 2X Booster' : 'Simulate 2X Speed Booster'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoWalletCoins((c) => c + 500)}
                      className="px-4 py-2.5 rounded-xl bg-[#18232D] border border-[#22303D] text-[#F5F7FA] text-xs font-semibold cursor-pointer hover:border-[#F5BD45]/45 transition"
                    >
                      +500 Demo SC
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'mining' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FA]">
                      4-Hour Server Mining Console (Demo)
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-[#00D69A]/15 border border-[#00D69A]/40 text-xs font-bold text-[#00D69A]">
                      {demoMiningActive ? (demoBoosterActive ? 'ACTIVE · 2X' : 'ACTIVE · 1X') : 'IDLE'}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#9AA8B5] flex items-center gap-2">
                        <Timer className="w-4 h-4 text-[#00D69A]" />
                        Remaining Session Window
                      </span>
                      <span className="font-mono-tabular font-bold text-[#00D69A]">
                        {formatHms(demoRemainingSeconds)}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#080D12] overflow-hidden">
                      <div
                        className="h-full usdt-gradient transition-all duration-300"
                        style={{ width: `${Math.round(progressRatio * 100)}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs pt-1">
                      <div>
                        <span className="text-[#9AA8B5] block">Daily Sessions</span>
                        <strong className="text-[#F5F7FA] tabular-nums">1 / 3 Used</strong>
                      </div>
                      <div>
                        <span className="text-[#9AA8B5] block">Daily Boosters</span>
                        <strong className="text-[#F5F7FA] tabular-nums">
                          {demoBoosterActive ? '1 / 4 Active' : '0 / 4 Used'}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[#9AA8B5] block">Booster Cooldown</span>
                        <strong className="text-[#00AFA0] tabular-nums">30 Minutes</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'rewards' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FA]">7-Day UTC Check-In Preview</h3>
                    <span className="px-2.5 py-1 rounded-full bg-[#00D69A]/15 text-xs font-bold text-[#00D69A]">
                      2 Ads / Claim
                    </span>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {[
                      { day: 1, mult: '1.05x', done: true },
                      { day: 2, mult: '1.10x', done: true },
                      { day: 3, mult: '1.15x', current: true },
                      { day: 4, mult: '1.18x', done: false },
                      { day: 5, mult: '1.19x', done: false },
                      { day: 6, mult: '1.19x', done: false },
                      { day: 7, mult: '1.20x', done: false },
                    ].map((d) => (
                      <div
                        key={d.day}
                        className={`rounded-xl p-2.5 text-center border ${d.done
                          ? 'bg-[#00D69A]/12 border-[#00D69A]/45'
                          : d.current
                            ? 'bg-[#F5BD45]/12 border-[#F5BD45]/55'
                            : 'bg-[#18232D] border-[#22303D]'
                          }`}
                      >
                        <div className="text-[11px] font-bold text-[#F5F7FA]">D{d.day}</div>
                        <div className="text-[10px] font-semibold text-[#9AA8B5] mt-1">{d.mult}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'games' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FA]">Unified Bonus Game Credits</h3>
                    <span className="px-2.5 py-1 rounded-full bg-[#00AFA0]/15 text-xs font-bold text-[#00AFA0]">
                      Shared Across 3 Games
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#18232D] border border-[#F5BD45]/35 p-3.5">
                      <div className="text-xs font-bold text-[#F5BD45]">MINES</div>
                      <div className="text-sm font-bold text-[#F5F7FA] mt-1">5×5 · 3 Mines</div>
                      <div className="text-[11px] text-[#9AA8B5] mt-1">22 Safe Gems · 97% RTP</div>
                    </div>
                    <div className="rounded-xl bg-[#18232D] border border-[#00AFA0]/35 p-3.5">
                      <div className="text-xs font-bold text-[#00AFA0]">TOWER RUSH</div>
                      <div className="text-sm font-bold text-[#F5F7FA] mt-1">10 Floors Max</div>
                      <div className="text-[11px] text-[#9AA8B5] mt-1">Up to 15.00× Multiplier</div>
                    </div>
                    <div className="rounded-xl bg-[#18232D] border border-[#00D69A]/35 p-3.5">
                      <div className="text-xs font-bold text-[#00D69A]">CHICKEN ROAD</div>
                      <div className="text-sm font-bold text-[#F5F7FA] mt-1">16 Lanes Max</div>
                      <div className="text-[11px] text-[#9AA8B5] mt-1">Up to 279.30× Multiplier</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'wallet' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FA]">
                      Interactive Super Coins Estimator
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5BD45]/15 text-xs font-bold text-[#F5BD45]">
                      Min 20,000 SC
                    </span>
                  </div>
                  <p className="text-xs text-[#9AA8B5]">
                    Use the converter panel below to preview exact Super Coins → internal Wallet
                    USDT math (`100,000 SC = 1.00 USDT`).
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Super Coins Converter Simulator */}
            <div className="fintech-card p-6 border-[#00D69A]/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#9AA8B5]">
                    CONVERSION SIMULATOR
                  </span>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">Super Coins → Wallet USDT</h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#18232D] border border-[#22303D] text-[11px] font-semibold text-[#00D69A]">
                  100k SC = $1.00
                </span>
              </div>

              <div>
                <label
                  htmlFor="demo-sc-input"
                  className="block text-xs font-semibold text-[#9AA8B5] mb-1.5"
                >
                  Enter Super Coins Amount (Min {MINING_CONSTANTS.minConversionCoins.toLocaleString()} SC)
                </label>
                <input
                  id="demo-sc-input"
                  type="number"
                  min={0}
                  max={5000000}
                  step={1000}
                  value={converterInput}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setConverterInput(Number.isFinite(val) && val >= 0 ? val : 0);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#18232D] border border-[#22303D] text-[#F5F7FA] font-mono-tabular font-bold text-base focus:outline-none focus:border-[#00D69A]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {[20000, 50000, 100000, 250000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setConverterInput(preset)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums border transition cursor-pointer ${converterInput === preset
                      ? 'bg-[#00D69A]/15 border-[#00D69A] text-[#00D69A]'
                      : 'bg-[#18232D] border-[#22303D] text-[#9AA8B5] hover:text-[#F5F7FA]'
                      }`}
                  >
                    {preset.toLocaleString()} SC
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[#00D69A]/10 border border-[#00D69A]/30 p-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#9AA8B5]">
                  Estimated Internal Credit
                </span>
                <span className="text-lg font-bold text-[#00D69A] font-mono-tabular">
                  {convertedPreviewUsdt} USDT
                </span>
              </div>

              {converterInput > 0 && converterInput < MINING_CONSTANTS.minConversionCoins && (
                <p className="text-xs font-semibold text-[#F06464]">
                  Minimum {MINING_CONSTANTS.minConversionCoins.toLocaleString()} Super Coins
                  required for conversion.
                </p>
              )}

              <div className="pt-3 border-t border-[#22303D] flex items-start gap-2 text-[11px] text-[#9AA8B5]">
                <CheckCircle2 className="w-4 h-4 text-[#00D69A] shrink-0 mt-0.5" />
                <span>
                  Estimated redemption value subject to verification and applicable platform terms.
                  Simulator output does not represent guaranteed payouts.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
