import React from 'react';
import { APP_IDENTITY } from '../data/verifiedAppData';
import type { PublicApiStatus } from '../types/app';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  apiStatus: PublicApiStatus;
  onSelectLegalTab: (tab: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ apiStatus, onSelectLegalTab }) => {
  return (
    <footer className="border-t border-[#22303D] bg-[#080D12] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#22303D]">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <div className="text-sm font-bold tracking-wider text-[#F5F7FA]">
                  {APP_IDENTITY.name.toUpperCase()}
                </div>
                <div className="text-[10px] font-semibold tracking-widest text-[#9AA8B5] uppercase">
                  {APP_IDENTITY.subtitle}
                </div>
              </div>
            </div>
            <p className="text-xs text-[#9AA8B5] leading-relaxed">
              Server-verified virtual mining simulation, Super Coins ledger, Daily Check-In streaks,
              Lucky Spin, and Bonus Mini Games.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#111A22] border border-[#22303D] text-[11px] font-semibold">
              <span
                className={`w-2 h-2 rounded-full ${
                  apiStatus === 'online'
                    ? 'bg-[#00D69A]'
                    : apiStatus === 'loading'
                      ? 'bg-[#F5BD45]'
                      : 'bg-[#9AA8B5]'
                }`}
              />
              <span className="text-[#9AA8B5]">
                Public API: {apiStatus === 'online' ? 'Online' : apiStatus === 'loading' ? 'Checking' : 'Offline Fallback'}
              </span>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#F5F7FA] mb-3">
              Platform Features
            </h3>
            <ul className="space-y-2 text-xs text-[#9AA8B5]">
              <li>
                <a href="#dashboard" className="hover:text-[#00D69A] transition-colors">
                  Demo Dashboard
                </a>
              </li>
              <li>
                <a href="#mining" className="hover:text-[#00D69A] transition-colors">
                  4H Mining &amp; 2X Boosters
                </a>
              </li>
              <li>
                <a href="#rewards" className="hover:text-[#00D69A] transition-colors">
                  Super Coins &amp; Daily Streaks
                </a>
              </li>
              <li>
                <a href="#games" className="hover:text-[#00D69A] transition-colors">
                  Lucky Spin &amp; Bonus Games
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#F5F7FA] mb-3">
              Wallet &amp; Support
            </h3>
            <ul className="space-y-2 text-xs text-[#9AA8B5]">
              <li>
                <a href="#wallet" className="hover:text-[#00D69A] transition-colors">
                  Wallet &amp; Policy Status
                </a>
              </li>
              <li>
                <a href="#screenshots" className="hover:text-[#00D69A] transition-colors">
                  App Screenshots Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#00D69A] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#support" className="hover:text-[#00D69A] transition-colors">
                  Support ({APP_IDENTITY.supportEmail})
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#F5F7FA] mb-3">
              Compliance &amp; Legal
            </h3>
            <ul className="space-y-2 text-xs text-[#9AA8B5]">
              <li>
                <a
                  href="#legal"
                  onClick={() => onSelectLegalTab('privacy')}
                  className="hover:text-[#00D69A] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#legal"
                  onClick={() => onSelectLegalTab('terms')}
                  className="hover:text-[#00D69A] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#download" className="hover:text-[#00D69A] transition-colors">
                  Download App (v{APP_IDENTITY.version})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#9AA8B5]">
          <p>
            © {new Date().getFullYear()} {APP_IDENTITY.name}. Simulated virtual rewards platform — no
            real blockchain mining, no guaranteed income, and no guaranteed financial returns.
          </p>
          <span className="font-mono-tabular shrink-0">v{APP_IDENTITY.version}</span>
        </div>
      </div>
    </footer>
  );
};
