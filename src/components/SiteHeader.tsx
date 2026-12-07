import React, { useEffect, useState } from 'react';
import { Menu, Pencil, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface SiteHeaderProps {
  onSelectQuote: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#ai-solutions', label: 'AI Solutions' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#faqs', label: 'FAQs' },
];

export function SiteHeader({ onSelectQuote }: SiteHeaderProps) {
  const {
    content,
    authStatus,
    editMode,
    setEditMode,
    setEditorOpen,
    signOutUser,
  } = useSiteContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#011962]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#011962] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#011962]"
          >
            {content.brand.logoImage ? (
              <img
                src={content.brand.logoImage}
                alt={content.brand.name}
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
            ) : (
              content.brand.name
            )}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#011962] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#011962]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA on desktop, Touch Menu button on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={onSelectQuote}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#011962] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011962]"
            >
              {content.brand.ctaLabel}
            </a>

            {(authStatus === 'admin' || authStatus === 'owner') && (
              <button
                type="button"
                onClick={signOutUser}
                className="hidden min-h-[40px] items-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:inline-flex"
              >
                Sign out
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-slate-50 md:hidden shrink-0 focus-visible:outline-2 focus-visible:outline-[#011962]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Touch-optimized Mobile Navigation Sheet */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/40 backdrop-blur-xs md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-display text-lg font-bold text-[#011962]">
                  {content.brand.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] active:bg-slate-100"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col divide-y divide-slate-100" aria-label="Mobile links">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[52px] items-center justify-between px-2 text-base font-medium text-[#0F172A] active:bg-slate-50"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-slate-400">
                      ↗
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-5">
              {(authStatus === 'owner' || authStatus === 'admin' || authStatus === 'signed-out') && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setEditMode(authStatus === 'admin' || authStatus === 'owner' ? !editMode : true);
                    if ((authStatus === 'admin' || authStatus === 'owner') && !editMode) setEditorOpen(true);
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-[#0F172A] active:bg-slate-50"
                >
                  <Pencil className="h-4 w-4 text-[#011962]" aria-hidden="true" />
                  {authStatus === 'admin' || authStatus === 'owner'
                    ? editMode
                      ? 'Finish editing text & images'
                      : 'Customize text & images'
                    : 'Sign in to edit'}
                </button>
              )}

              {(authStatus === 'admin' || authStatus === 'owner') && (
                <button
                  type="button"
                  onClick={signOutUser}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  Sign out
                </button>
              )}

              <a
                href="#contact"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectQuote();
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#011962] px-4 py-3 text-base font-medium text-white active:bg-[#1E40AF]"
              >
                {content.brand.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
