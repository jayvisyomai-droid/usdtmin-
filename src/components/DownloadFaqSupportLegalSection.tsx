import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  HelpCircle,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  APP_IDENTITY,
  FAQ_ITEMS,
  PRIVACY_POLICY_SECTIONS,
  TERMS_SECTIONS,
} from '../data/verifiedAppData';
import { BrandLogo } from './BrandLogo';

interface DownloadFaqSupportLegalSectionProps {
  legalTab: 'privacy' | 'terms';
  onChangeLegalTab: (tab: 'privacy' | 'terms') => void;
}

export const DownloadFaqSupportLegalSection: React.FC<DownloadFaqSupportLegalSectionProps> = ({
  legalTab,
  onChangeLegalTab,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopySupport = async () => {
    try {
      await navigator.clipboard.writeText(APP_IDENTITY.supportEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const hasAndroidUrl = Boolean(APP_IDENTITY.androidDownloadUrl);

  return (
    <>
      {/* 1. DOWNLOAD APPLICATION SECTION */}
      <section id="download" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fintech-card p-6 sm:p-10 border-[#00D69A]/35 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#00D69A]">
                <Smartphone className="w-4 h-4" />
                <span>DOWNLOAD APPLICATION</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#F5F7FA] tracking-tight">
                Run USDT Mining on Android or Preview in Browser
              </h2>
              <p className="text-sm sm:text-base text-[#9AA8B5] leading-relaxed max-w-2xl">
                Built with Flutter (`v{APP_IDENTITY.version}`) with Google Sign-In, Email OTP
                verification, UMP ad consent management, and live FastAPI synchronization.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {hasAndroidUrl ? (
                  <a
                    href={APP_IDENTITY.androidDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00D69A] text-[#041711] text-sm font-bold hover:brightness-110 transition"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Android APK (v{APP_IDENTITY.version})</span>
                  </a>
                ) : (
                  <a
                    href="#support"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00D69A] text-[#041711] text-sm font-bold hover:brightness-110 transition"
                  >
                    <Download className="w-5 h-5" />
                    <span>Request Release Build (Android v{APP_IDENTITY.version})</span>
                  </a>
                )}

                <a
                  href="#dashboard"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#18232D] border border-[#22303D] text-[#F5F7FA] text-sm font-semibold hover:border-[#00AFA0] transition"
                >
                  <span>Explore Interactive Demo</span>
                </a>
              </div>
              {!hasAndroidUrl && (
                <p className="text-xs text-[#9AA8B5]">
                  Direct APK / store link can be configured via{' '}
                  <code className="text-[#F5F7FA]">VITE_ANDROID_DOWNLOAD_URL</code> when the signed
                  release package is published.
                </p>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#18232D] border border-[#22303D] p-5 space-y-3.5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#22303D]">
                <BrandLogo size="md" />
                <div>
                  <div className="text-sm font-bold text-[#F5F7FA]">{APP_IDENTITY.fullTitle}</div>
                  <div className="text-xs text-[#9AA8B5]">Flutter Client · FastAPI Backend</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#9AA8B5] block">Release Version</span>
                  <strong className="text-[#F5F7FA] font-mono-tabular">v{APP_IDENTITY.version}</strong>
                </div>
                <div>
                  <span className="text-[#9AA8B5] block">Auth Methods</span>
                  <strong className="text-[#F5F7FA]">Google &amp; Email OTP</strong>
                </div>
                <div>
                  <span className="text-[#9AA8B5] block">Ad Compliance</span>
                  <strong className="text-[#00D69A]">Google UMP + SSV</strong>
                </div>
                <div>
                  <span className="text-[#9AA8B5] block">Device Impact</span>
                  <strong className="text-[#00AFA0]">Zero CPU Mining</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
              Clear Answers on Simulation, Rewards &amp; Compliance
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="fintech-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#18232D]/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#18232D] border border-[#22303D] text-[#00D69A] shrink-0">
                        {item.category}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#F5F7FA]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9AA8B5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#00D69A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-[#9AA8B5] leading-relaxed border-t border-[#22303D]/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CONTACT & SUPPORT */}
      <section id="support" className="py-16 sm:py-20 border-b border-[#22303D] bg-[#080D12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 fintech-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="text-xs font-bold tracking-widest uppercase text-[#00AFA0] mb-2">
                  CONTACT &amp; SUPPORT
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight">
                  Operator Account &amp; Compliance Assistance
                </h2>
                <p className="text-sm text-[#9AA8B5] mt-2 leading-relaxed">
                  Need help with account login, 4-hour mining session verification, or your Super
                  Coins ledger? Reach the support team via the official support address listed in
                  the application&apos;s Profile &amp; Settings view.
                </p>
              </div>

              <div className="rounded-xl bg-[#18232D] border border-[#22303D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#00D69A] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold uppercase text-[#9AA8B5]">
                      OFFICIAL SUPPORT EMAIL
                    </div>
                    <a
                      href={`mailto:${APP_IDENTITY.supportEmail}`}
                      className="text-sm font-bold text-[#F5F7FA] hover:text-[#00D69A] transition break-all"
                    >
                      {APP_IDENTITY.supportEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopySupport}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00D69A]/15 text-[#00D69A] text-xs font-bold hover:bg-[#00D69A]/25 transition cursor-pointer shrink-0"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 fintech-card p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#F5F7FA]">
                <ShieldCheck className="w-5 h-5 text-[#00D69A]" />
                <span>Support Guidelines &amp; Platform Rules</span>
              </div>
              <ul className="space-y-3 text-sm text-[#9AA8B5]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00D69A] font-bold">•</span>
                  <span>
                    Mining runs on server-verified 4-hour cycles; include your registered username or
                    account email when contacting support.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00D69A] font-bold">•</span>
                  <span>
                    Rewarded actions require full video completion and valid ad transaction checks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00D69A] font-bold">•</span>
                  <span>
                    Withdrawal availability remains governed by live compliance and revenue
                    reconciliation status.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRIVACY POLICY, TERMS & CONDITIONS & FINANCIAL COMPLIANCE */}
      <section id="legal" className="py-16 sm:py-20 bg-[#080D12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Mandatory Financial Risk & Simulation Disclaimer Box */}
          <div className="rounded-2xl bg-[#111A22] border border-[#F5BD45]/45 p-5 sm:p-6 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-[#F5BD45] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-[#F5BD45]">
                Financial Risk &amp; Simulation Compliance Disclosure
              </h2>
              <p className="text-xs sm:text-sm text-[#9AA8B5] leading-relaxed">
                USDT Mining is a digital simulation and entertainment rewards platform. Displayed
                USDT values, Super Coins, mining speeds, and game multipliers do not represent real
                cryptocurrency mining, guaranteed income, investment returns, or guaranteed fiat/crypto
                payouts. Eligible withdrawal requests remain disabled until platform compliance
                checks (ad revenue reconciliation and legal verification) are satisfied.
              </p>
            </div>
          </div>

          {/* Tabbed Privacy Policy & Terms & Conditions */}
          <div className="fintech-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#22303D]">
              <div>
                <div className="text-xs font-bold tracking-widest uppercase text-[#00D69A] mb-1">
                  LEGAL DOCUMENTATION
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                  Privacy Policy &amp; Terms and Conditions
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#18232D] border border-[#22303D] self-start sm:self-auto">
                <button
                  type="button"
                  id="privacy-policy-tab"
                  onClick={() => onChangeLegalTab('privacy')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                    legalTab === 'privacy'
                      ? 'bg-[#00D69A] text-[#041711]'
                      : 'text-[#9AA8B5] hover:text-[#F5F7FA]'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Privacy Policy</span>
                </button>
                <button
                  type="button"
                  id="terms-tab"
                  onClick={() => onChangeLegalTab('terms')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                    legalTab === 'terms'
                      ? 'bg-[#00D69A] text-[#041711]'
                      : 'text-[#9AA8B5] hover:text-[#F5F7FA]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Terms &amp; Conditions</span>
                </button>
              </div>
            </div>

            <div
              id={legalTab === 'privacy' ? 'privacy-policy' : 'terms-and-conditions'}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6"
            >
              {(legalTab === 'privacy' ? PRIVACY_POLICY_SECTIONS : TERMS_SECTIONS).map((sec) => (
                <article key={sec.title} className="rounded-xl bg-[#18232D] border border-[#22303D] p-5">
                  <h3 className="text-base font-bold text-[#00AFA0] mb-2">{sec.title}</h3>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="text-xs sm:text-sm text-[#F5F7FA]/90 leading-relaxed mb-2">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-1.5 mt-2">
                      {sec.bullets.map((b) => (
                        <li key={b} className="text-xs text-[#9AA8B5] flex items-start gap-2">
                          <span className="text-[#00D69A] font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
