import React, { useState } from 'react';
import { Building2, Car, Dices, Gem, Ticket } from 'lucide-react';
import { BONUS_GAMES, LUCKY_SPIN_SECTORS } from '../data/verifiedAppData';

export const GamesAndSpinSection: React.FC = () => {
  // Interactive Lucky Spin Demo state
  const [spinRotation, setSpinRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinOutcome, setSpinOutcome] = useState<string>('Tap Spin Demo to test the 6-sector wheel');

  const handleSpinDemo = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const results = [
      { label: '+10 Super Coins (0.5×)', sectorDeg: 30 },
      { label: '+20 Super Coins (1×)', sectorDeg: 90 },
      { label: '+40 Super Coins (2× Jackpot)', sectorDeg: 150 },
      { label: 'Better Luck Next Spin (0 SC)', sectorDeg: 210 },
      { label: '+20 Super Coins (1×)', sectorDeg: 270 },
      { label: '+10 Super Coins (0.5×)', sectorDeg: 330 },
    ];
    const picked = results[Math.floor(Math.random() * results.length)];
    const nextAngle = spinRotation + 1080 + picked.sectorDeg;
    setSpinRotation(nextAngle);
    window.setTimeout(() => {
      setIsSpinning(false);
      setSpinOutcome(`Demo Spin Result: ${picked.label}`);
    }, 1100);
  };

  return (
    <section id="games" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. SPIN & WIN (LUCKY SPIN) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A]">
              SPIN &amp; WIN · LUCKY SPIN
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Server-Calculated Lucky Spin Wheel
            </h2>
            <p className="text-sm sm:text-base text-[#9AA8B5] leading-relaxed">
              Every operator receives <strong className="text-[#F5F7FA]">3 Lucky Spins per UTC day</strong>{' '}
              calculated server-side using a cryptographically random weighted table (`secrets.SystemRandom`).
              Outcomes credit Super Coins directly to the reward ledger.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {LUCKY_SPIN_SECTORS.map((sec) => (
                <div
                  key={sec.label}
                  className="rounded-xl bg-[#111A22] border border-[#22303D] p-3.5 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-bold text-[#F5F7FA]">{sec.label}</div>
                    <div className="text-[11px] text-[#9AA8B5]">{sec.sublabel}</div>
                  </div>
                  <span
                    className="font-mono-tabular text-xs font-bold px-2 py-1 rounded-lg bg-[#18232D]"
                    style={{ color: sec.color }}
                  >
                    {sec.weight}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#9AA8B5]">
              Out of daily spins? The app&apos;s <strong className="text-[#F5F7FA]">Get More Spin Chances</strong>{' '}
              sheet lets users unlock extra bonus attempts via rewarded ads, daily tasks, or
              referrals.
            </p>
          </div>

          {/* Interactive Lucky Spin Wheel Demo */}
          <div className="lg:col-span-6 fintech-card p-6 flex flex-col items-center text-center">
            <div className="w-full flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#F5BD45] px-2.5 py-1 rounded-full bg-[#F5BD45]/12 border border-[#F5BD45]/35">
                DEMO PREVIEW · LUCKY SPIN
              </span>
              <span className="text-xs font-semibold text-[#9AA8B5]">3 Spins / UTC Day</span>
            </div>

            <div className="relative w-56 h-56 sm:w-64 sm:h-64 my-2 flex items-center justify-center">
              {/* Top Pointer */}
              <div
                aria-hidden="true"
                className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-10 border-r-10 border-t-16 border-l-transparent border-r-transparent border-t-[#F5BD45]"
              />
              {/* Wheel */}
              <div
                className="w-full h-full rounded-full border-4 border-[#22303D] shadow-[0_0_40px_rgba(0,214,154,0.16)] transition-transform duration-1100 ease-out relative overflow-hidden"
                style={{
                  transform: `rotate(${spinRotation}deg)`,
                  background:
                    'conic-gradient(#00D69A 0deg 60deg, #18232D 60deg 120deg, #00AFA0 120deg 180deg, #F5BD45 180deg 240deg, #1E2B38 240deg 300deg, #00D69A 300deg 360deg)',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#080D12] border-2 border-[#00D69A] flex items-center justify-center shadow-lg">
                    <Dices className="w-6 h-6 text-[#00D69A]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs sm:text-sm font-semibold text-[#00D69A] min-h-5">
              {spinOutcome}
            </div>

            <button
              type="button"
              onClick={handleSpinDemo}
              disabled={isSpinning}
              className="mt-4 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#00D69A] text-[#041711] text-sm font-bold hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
            >
              {isSpinning ? 'Spinning Demo Wheel...' : 'Spin Demo Wheel'}
            </button>
          </div>
        </div>

        {/* 2. MINI GAMES (BONUS GAMES HUB) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold tracking-widest uppercase text-[#00AFA0] mb-2">
                BONUS MINI GAMES
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
                Three Server-Settled Games, One Unified Credit Wallet
              </h2>
              <p className="text-sm sm:text-base text-[#9AA8B5] mt-2">
                Mines, Tower Rush, and Chicken Road share one attempt balance: 1 free daily attempt
                per UTC day plus unlimited extra attempts unlocked by watching verified rewarded ads.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111A22] border border-[#22303D] text-xs font-semibold text-[#F5F7FA] shrink-0">
              <Ticket className="w-4 h-4 text-[#F5BD45]" />
              <span>1 Daily Free + Unlimited Ad Attempts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BONUS_GAMES.map((game) => {
              const Icon =
                game.id === 'MINES' ? Gem : game.id === 'TOWER_RUSH' ? Building2 : Car;
              return (
                <article
                  key={game.id}
                  className="fintech-card p-5 flex items-center gap-3.5 hover:border-[#00D69A]/40 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                    style={{
                      backgroundColor: `${game.accent}1A`,
                      borderColor: `${game.accent}44`,
                      color: game.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">{game.name}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
