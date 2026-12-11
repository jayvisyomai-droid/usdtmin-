import React, { useState } from 'react';
import { Menu, X, Download, ShieldCheck, RefreshCw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PublicApiStatus } from '../types/app';
import { APP_IDENTITY } from '../data/verifiedAppData';

interface NavbarProps {
  apiStatus: PublicApiStatus;
  onRefreshApi: () => void;
}

const NAV_LINKS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Mining', href: '#mining' },
  { label: 'Rewards', href: '#rewards' },
  { label: 'Mini Games', href: '#games' },
  { label: 'Wallet', href: '#wallet' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Support', href: '#support' },
];

export const Navbar: React.FC<NavbarProps> = ({ apiStatus, onRefreshApi }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const statusBadge =
    apiStatus === 'online'
      ? { dot: 'bg-[#00D69A]', text: 'API Online', ring: 'border-[#00D69A]/35 text-[#00D69A]' }
      : apiStatus === 'loading'
        ? { dot: 'bg-[#F5BD45] animate-pulse', text: 'Checking API', ring: 'border-[#F5BD45]/35 text-[#F5BD45]' }
        : { dot: 'bg-[#9AA8B5]', text: 'Spec Fallback', ring: 'border-[#22303D] text-[#9AA8B5]' };

  return (
    <header className="sticky top-0 z-50 border-b border-[#22303D] bg-[#080D12]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D69A] rounded-lg"
          >
            <BrandLogo size="sm" />
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold tracking-wider text-[#F5F7FA] leading-tight truncate">
                {APP_IDENTITY.name.toUpperCase()}
              </div>
              <div className="text-[10px] font-semibold tracking-widest text-[#9AA8B5] uppercase truncate">
                {APP_IDENTITY.subtitle}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#9AA8B5] hover:text-[#F5F7FA] hover:bg-[#111A22] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRefreshApi}
              title="Refresh public backend API status"
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111A22] border text-xs font-semibold transition-colors hover:bg-[#18232D] cursor-pointer ${statusBadge.ring}`}
            >
              <span className={`w-2 h-2 rounded-full ${statusBadge.dot}`} />
              <span>{statusBadge.text}</span>
              <RefreshCw className={`w-3 h-3 opacity-75 ${apiStatus === 'loading' ? 'animate-spin' : ''}`} />
            </button>

            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00D69A] text-[#041711] text-sm font-bold hover:bg-[#00e4a4] transition-colors shadow-[0_0_24px_rgba(0,214,154,0.18)]"
            >
              <Download className="w-4 h-4" />
              <span>Download App</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl bg-[#111A22] border border-[#22303D] text-[#F5F7FA] hover:bg-[#18232D] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#22303D] bg-[#080D12] px-4 py-4 space-y-2">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#111A22] border border-[#22303D] mb-2">
            <span className="inline-flex items-center gap-2 text-xs text-[#9AA8B5] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#00D69A]" />
              Simulated Rewards Environment
            </span>
            <button
              type="button"
              onClick={onRefreshApi}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${statusBadge.ring}`}
            >
              <span className={`w-2 h-2 rounded-full ${statusBadge.dot}`} />
              <span>{statusBadge.text}</span>
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl bg-[#111A22] border border-[#22303D] text-sm font-medium text-[#F5F7FA] hover:border-[#00D69A]/40 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#download"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00D69A] text-[#041711] text-sm font-bold"
          >
            <Download className="w-4 h-4" />
            <span>Download App (v{APP_IDENTITY.version})</span>
          </a>
        </div>
      )}
    </header>
  );
};
