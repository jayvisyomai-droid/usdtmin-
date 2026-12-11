import React from 'react';
import { UserCheck, Cpu, Gift, Wallet } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UserCheck,
    accent: '#00D69A',
    title: 'Authenticate Securely',
    desc: 'Sign in or register with Google Sign-In or Email OTP verification. Sessions are protected by TLS and versioned JWT tokens.',
  },
  {
    step: '02',
    icon: Cpu,
    accent: '#00AFA0',
    title: 'Activate 4H Cloud Sessions',
    desc: 'Watch a verified rewarded advertisement to start a server-timed 4-hour session (up to 3/day) and optionally stack 2X 60-minute boosters.',
  },
  {
    step: '03',
    icon: Gift,
    accent: '#F5BD45',
    title: 'Collect Streaks, Spins & Games',
    desc: 'Build 7-day UTC login streaks, spin the Lucky Spin wheel (3/day), claim Daily Tasks, and play Mines, Tower Rush, or Chicken Road.',
  },
  {
    step: '04',
    icon: Wallet,
    accent: '#00D69A',
    title: 'Convert & Track in Ledger',
    desc: 'Convert 20,000+ Super Coins at the 100,000 SC = 1.00 USDT internal rate inside your Wallet, subject to compliance and verification gates.',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-2">
            HOW IT WORKS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
            Four Transparent Steps From Onboarding to Ledger
          </h2>
          <p className="text-sm sm:text-base text-[#9AA8B5] mt-2">
            Built around server-authoritative timers, idempotent ledger entries, and verified ad
            events instead of unverified client ticks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className="fintech-card p-6 hover:border-[#00D69A]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${item.accent}1A`,
                        borderColor: `${item.accent}44`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-bold text-[#9AA8B5] px-2.5 py-1 rounded-lg bg-[#18232D] border border-[#22303D]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">{item.title}</h3>
                  <p className="text-sm text-[#9AA8B5] leading-relaxed mt-2">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
