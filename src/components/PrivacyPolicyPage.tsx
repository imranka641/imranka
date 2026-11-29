import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Printer,
  ShieldCheck,
  Sun,
  Moon,
  FileCheck2,
} from 'lucide-react';
import { MAKECV_PRIVACY_POLICY } from '../data/privacyPolicyData';
import { useTheme } from '../context/ThemeContext';
import { navigateToRoute } from '../utils/navigation';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
  const { theme, toggleTheme } = useTheme();
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyPolicyUrl = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard.writeText(window.location.href);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`policy-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030612] dark:bg-[#030612] light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300 font-sans">
      {/* Clean 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-40 bg-[#030612]/90 dark:bg-[#030612]/90 light:bg-white/95 backdrop-blur-md border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden sm:inline-block text-sm font-display font-semibold text-slate-200 light:text-slate-800 whitespace-nowrap shrink-0">
            MakeCV · Privacy Policy
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopyPolicyUrl}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 light:text-slate-700 bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Copy direct Privacy Policy URL"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400 light:text-blue-600" />
                  <span>Copy URL</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 light:text-slate-700 bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Print Privacy Policy"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-300 light:text-slate-700 bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Document Canvas */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Document Masthead */}
        <div className="pb-8 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 mb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-cyan-400 light:text-blue-700 mb-4">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{MAKECV_PRIVACY_POLICY.appName}</span>
            <span aria-hidden="true" className="text-slate-600 light:text-slate-400">
              ·
            </span>
            <span>{MAKECV_PRIVACY_POLICY.platform}</span>
            <span aria-hidden="true" className="text-slate-600 light:text-slate-400">
              ·
            </span>
            <span>Developer: {MAKECV_PRIVACY_POLICY.developer}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white light:text-slate-900 mb-4 text-balance">
            {MAKECV_PRIVACY_POLICY.title}
          </h1>

          <p className="text-sm text-slate-400 light:text-slate-600 font-mono">
            Effective date: <strong className="text-slate-200 light:text-slate-900">{MAKECV_PRIVACY_POLICY.effectiveDate}</strong>
          </p>
        </div>

        {/* 30 / 70 Asymmetric Editorial Layout: Index Rail + Policy Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Section Index Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4 print:hidden">
            <div className="p-5 rounded-2xl bg-[#080e22]/85 dark:bg-[#080e22]/85 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 light:text-slate-500 mb-3">
                Policy Contents
              </div>
              <nav aria-label="Privacy Policy Sections" className="space-y-1">
                {MAKECV_PRIVACY_POLICY.sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs sm:text-sm text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-blue-700 hover:bg-slate-900/60 light:hover:bg-slate-100 transition-colors flex items-baseline gap-2.5 cursor-pointer"
                  >
                    <span className="font-mono text-[11px] text-cyan-400 light:text-blue-600 tabular-nums shrink-0">
                      0{section.number}.
                    </span>
                    <span className="truncate">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-4 rounded-2xl bg-[#080e22]/70 dark:bg-[#080e22]/70 light:bg-white border border-slate-800/80 light:border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-400 light:text-slate-600">
                Related document
              </span>
              <a
                href="/terms-of-service"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/terms-of-service');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 light:text-blue-700 hover:underline whitespace-nowrap"
              >
                <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                <span>Terms of Service</span>
              </a>
            </div>
          </aside>

          {/* Main Policy Document Prose (Optimal 65–75ch reading measure) */}
          <article className="lg:col-span-8 max-w-2xl space-y-10">
            {MAKECV_PRIVACY_POLICY.sections.map((section) => (
              <section
                key={section.id}
                id={`policy-${section.id}`}
                className="scroll-mt-24 pb-8 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 last:border-b-0 last:pb-0"
              >
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white light:text-slate-900 mb-4 flex items-baseline gap-2.5">
                  <span className="text-sm font-mono text-cyan-400 light:text-blue-600 tabular-nums">
                    {section.number}.
                  </span>
                  <span>{section.title}</span>
                </h2>

                {section.paragraphs && (
                  <div className="space-y-3 text-[15px] sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-3 mb-4 space-y-2 pl-5 list-disc marker:text-cyan-400 light:marker:text-blue-600 text-[15px] sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.afterBulletsParagraphs && (
                  <div className="mt-3 space-y-3 text-[15px] sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                    {section.afterBulletsParagraphs.map((paragraph, aIdx) => (
                      <p key={aIdx}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {section.externalLink && (
                  <div className="mt-3">
                    <a
                      href={section.externalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-cyan-400 light:text-blue-700 hover:underline break-all"
                    >
                      <span>{section.externalLink.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                )}

                {section.contactDetails && (
                  <div className="mt-4 p-5 rounded-2xl bg-[#080e22]/90 dark:bg-[#080e22]/90 light:bg-white border border-slate-800 light:border-slate-200 space-y-2 text-sm sm:text-base">
                    <div className="text-slate-300 light:text-slate-700">
                      <span className="font-semibold text-white light:text-slate-900">App:</span>{' '}
                      {section.contactDetails.app}
                    </div>
                    <div className="text-slate-300 light:text-slate-700">
                      <span className="font-semibold text-white light:text-slate-900">Developer:</span>{' '}
                      {section.contactDetails.developer}
                    </div>
                    <div className="text-slate-300 light:text-slate-700 flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-white light:text-slate-900">Email:</span>
                      <a
                        href={`mailto:${section.contactDetails.email}`}
                        className="inline-flex items-center gap-1.5 text-cyan-400 light:text-blue-700 hover:underline font-medium"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>{section.contactDetails.email}</span>
                      </a>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
    </div>
  );
};
