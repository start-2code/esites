import React from 'react';
import type { PortfolioProject } from '../types/siteContent';

/**
 * High-craft architectural website UI previews for portfolio items without uploaded images,
 * ensuring zero broken image placeholders while remaining replaceable in Edit Mode.
 */
export function PortfolioFallbackVisual({ project }: { project: PortfolioProject }) {
  if (project.customTheme === 'helen') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F6F3EE] p-5 text-[#1F2937] sm:p-6">
        <div className="flex items-center justify-between border-b border-stone-300/80 pb-3 text-[11px] tracking-wide text-stone-600">
          <span className="font-semibold text-stone-900">HELEN POPICH HARRIS</span>
          <span className="hidden sm:inline">Advisory · Coaching · Practice</span>
        </div>
        <div className="my-auto grid grid-cols-12 items-center gap-4 py-3">
          <div className="col-span-7 space-y-2.5">
            <p className="text-[11px] font-medium text-stone-500">Leadership &amp; Executive Practice</p>
            <p className="font-display text-lg font-semibold leading-tight text-stone-900 sm:text-xl">
              Clear judgement when decisions carry weight.
            </p>
            <p className="text-xs leading-relaxed text-stone-600">
              Confidential advisory for founders, partners and senior practitioners navigating growth.
            </p>
            <div className="pt-1">
              <span className="inline-block border-b border-stone-900 pb-0.5 text-[11px] font-medium text-stone-900">
                Book an introductory conversation
              </span>
            </div>
          </div>
          <div className="col-span-5 flex aspect-[3/4] flex-col justify-end rounded-md bg-gradient-to-b from-stone-300 via-stone-400/70 to-stone-600/80 p-3 text-white">
            <div className="h-10 w-10 rounded-full border border-white/50 bg-white/20" />
            <span className="mt-2 text-[10px] font-medium tracking-wide text-white/90">
              London · UK
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-stone-300/80 pt-2.5 text-[10px] text-stone-500">
          <span>01. Board Advisory</span>
          <span>02. Executive Transition</span>
          <span>03. Retreats</span>
        </div>
      </div>
    );
  }

  if (project.customTheme === 'greenco') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0B2E26] p-5 text-white sm:p-6">
        <div className="flex items-center justify-between border-b border-emerald-400/20 pb-3 text-[11px]">
          <span className="font-display font-semibold tracking-tight text-emerald-300">GREENCO</span>
          <span className="text-emerald-100/70">Operations · Packaging · Supply</span>
        </div>
        <div className="my-auto space-y-3 py-2">
          <p className="font-display text-xl font-semibold leading-tight text-white sm:text-2xl">
            Circular packaging engineered for commercial fleets.
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-emerald-100/80">
            Closed-loop materials, regional distribution hubs and audited carbon reductions across the UK.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="rounded border border-emerald-400/25 bg-emerald-950/60 p-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-emerald-300">94%</div>
              <div className="text-[10px] text-emerald-100/75">Recycled input</div>
            </div>
            <div className="rounded border border-emerald-400/25 bg-emerald-950/60 p-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-emerald-300">48h</div>
              <div className="text-[10px] text-emerald-100/75">UK dispatch</div>
            </div>
            <div className="rounded border border-emerald-400/25 bg-emerald-950/60 p-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-emerald-300">ISO</div>
              <div className="text-[10px] text-emerald-100/75">14001 certified</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-emerald-400/20 pt-2.5 text-[10px] text-emerald-200/70">
          <span>Product Catalogue</span>
          <span>Sustainability Report</span>
        </div>
      </div>
    );
  }

  if (!project.customTheme) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center text-slate-500">
        <span className="font-display text-lg font-semibold text-slate-700">
          {project.title || 'New project'}
        </span>
        <span className="text-xs">Add a preview image in the editor.</span>
      </div>
    );
  }

  // Celtic Bengals fallback showcase
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#1B1917] p-5 text-[#F5F5F4] sm:p-6">
      <div className="flex items-center justify-between border-b border-amber-200/15 pb-3 text-[11px]">
        <span className="font-display font-semibold tracking-wide text-amber-200">CELTIC BENGALS</span>
        <span className="text-stone-400">Breed Story · Queens · Kittens</span>
      </div>
      <div className="my-auto grid grid-cols-12 items-center gap-4 py-3">
        <div className="col-span-7 space-y-2.5">
          <p className="text-[11px] text-amber-200/80">TICA Registered Cattery</p>
          <p className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">
            Raised in the family home with calm temperaments and champion bloodlines.
          </p>
          <p className="text-xs leading-relaxed text-stone-300">
            Explore current litters, health screening records and reserve enquiries.
          </p>
        </div>
        <div className="col-span-5 flex aspect-square items-center justify-center rounded-md border border-amber-200/20 bg-gradient-to-br from-amber-900/40 via-stone-800 to-stone-900 p-4">
          <svg viewBox="0 0 64 64" className="h-14 w-14 text-amber-200/80" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M16 20 L22 10 L29 18 Q32 17 35 18 L42 10 L48 20 Q52 28 49 38 C46 48 38 54 32 54 C26 54 18 48 15 38 Q12 28 16 20 Z" />
            <circle cx="25" cy="30" r="2" fill="currentColor" />
            <circle cx="39" cy="30" r="2" fill="currentColor" />
            <path d="M29 38 L32 41 L35 38" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-amber-200/15 pt-2.5 text-[10px] text-stone-400">
        <span>Available Kittens</span>
        <span>Health &amp; Pedigree</span>
        <span>Enquiry Form</span>
      </div>
    </div>
  );
}
