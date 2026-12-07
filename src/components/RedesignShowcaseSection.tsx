import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, MoveHorizontal, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import type { RedesignComparison } from '../types/siteContent';
import { EditableMedia, EditableText } from './EditablePrimitives';

interface RedesignShowcaseSectionProps {
  onSelectProject: (projectType: string) => void;
}

function LegacyBeforeMockup({ item }: { item: RedesignComparison }) {
  if (item.legacyTheme === 'blank') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center text-slate-500">
        <span className="text-sm font-semibold">Before image not added</span>
        <span className="text-xs">Upload an image in the editor to show this comparison.</span>
      </div>
    );
  }

  if (item.legacyTheme === 'trades') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#D8DCE3] p-4 font-sans text-[#1E293B] select-none sm:p-6">
        {/* Dated cluttered 2-row nav */}
        <div className="border-b-2 border-slate-400 bg-[#CBD5E1] p-2.5 text-[10px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold uppercase tracking-wider text-slate-800">
              BIG MONKEY RENOVATION LTD — EST. 2012
            </span>
            <span className="text-slate-700">Tel: 020 7946 0000 | Free Estimates!</span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-3 border-t border-slate-300 pt-1 text-[10px] font-semibold text-blue-900 underline">
            <span>Home</span>
            <span>About Us</span>
            <span>Kitchens</span>
            <span>Bathrooms</span>
            <span>Loft Conversions</span>
            <span>Testimonials</span>
            <span>Gallery</span>
            <span>Contact Us</span>
          </div>
        </div>

        {/* Cramped legacy layout */}
        <div className="my-auto grid grid-cols-12 gap-3 py-3">
          <div className="col-span-8 border border-slate-400 bg-white/85 p-3">
            <p className="text-xs font-bold uppercase text-slate-800">
              Welcome to our website!
            </p>
            <p className="mt-1.5 text-[10px] leading-snug text-slate-600">
              We are a friendly reliable building and home improvement company offering all aspects
              of building work including plastering, tiling, kitchens, bathrooms, extensions and
              general property maintenance across London and surrounding counties since 2012...
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[9px] text-slate-700">
              <div className="border border-slate-300 bg-slate-100 p-1.5">Photo 01.jpg</div>
              <div className="border border-slate-300 bg-slate-100 p-1.5">Photo 02.jpg</div>
              <div className="border border-slate-300 bg-slate-100 p-1.5">Photo 03.jpg</div>
            </div>
          </div>
          <div className="col-span-4 space-y-2 border border-slate-400 bg-slate-200 p-2.5 text-[10px]">
            <p className="font-bold text-slate-800">Quick Links</p>
            <p className="text-blue-900 underline">Click here for quote</p>
            <p className="text-blue-900 underline">Download brochure PDF</p>
            <p className="text-slate-600">Call now for info</p>
          </div>
        </div>

        <div className="border-t border-slate-400 pt-2 text-center text-[9px] text-slate-600">
          Copyright 2016 Big Monkey Renovation · Best viewed on desktop 1024×768
        </div>
      </div>
    );
  }

  if (item.legacyTheme === 'advisory') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#E5E7EB] p-4 text-[#111827] select-none sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-400 bg-[#1E293B] px-3 py-2 text-[10px] text-slate-200">
          <span className="font-bold">FOUNDERS RESEARCH</span>
          <span>HOME | SERVICES | TEAM | PDF ARCHIVE | CONTACT</span>
        </div>

        <div className="my-auto space-y-2.5 border border-slate-300 bg-white p-3.5 text-[10px]">
          <p className="font-bold text-slate-900">Q3 Institutional Overview &amp; Advisory Notes</p>
          <p className="leading-snug text-slate-600">
            Founders Research &amp; Investment provides macroeconomic commentary and sector
            memoranda. Please refer to our archived PDF bulletins below for historical asset
            allocation updates and compliance disclosures required under regional guidance...
          </p>
          <div className="overflow-hidden border border-slate-300 text-[9px]">
            <div className="grid grid-cols-4 bg-slate-200 p-1 font-bold">
              <span>Report ID</span>
              <span>Quarter</span>
              <span>Sector</span>
              <span>File</span>
            </div>
            <div className="grid grid-cols-4 border-t border-slate-200 p-1 text-slate-700">
              <span>FR-2019-A</span>
              <span>Q1 2019</span>
              <span>Equities</span>
              <span className="text-blue-800 underline">doc.pdf</span>
            </div>
            <div className="grid grid-cols-4 border-t border-slate-200 p-1 text-slate-700">
              <span>FR-2019-B</span>
              <span>Q2 2019</span>
              <span>Fixed Inc.</span>
              <span className="text-blue-800 underline">doc2.pdf</span>
            </div>
          </div>
        </div>

        <div className="text-[9px] text-slate-500">
          Old static layout · Horizontal overflow on mobile screens
        </div>
      </div>
    );
  }

  // Legacy studio
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#27272A] p-4 text-zinc-200 select-none sm:p-6">
      <div className="flex items-center justify-between border border-zinc-600 bg-zinc-900 px-3 py-2 text-[10px]">
        <span className="font-bold tracking-widest">MYSATECH_WEB_V1</span>
        <span className="text-zinc-400">Projects | About | Contact</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-3 py-3">
        <div className="border-2 border-zinc-600 bg-zinc-800 p-3">
          <p className="text-xs font-semibold text-zinc-100">Architecture &amp; Interiors</p>
          <p className="mt-1.5 text-[10px] leading-snug text-zinc-400">
            Tiny boxed template with dark borders and heavy unoptimized gallery popups.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-1.5 border-2 border-zinc-600 bg-zinc-900 p-2 text-[9px] text-zinc-400">
          <div className="flex items-center justify-center border border-zinc-700 bg-zinc-800">
            img_01
          </div>
          <div className="flex items-center justify-center border border-zinc-700 bg-zinc-800">
            img_02
          </div>
          <div className="flex items-center justify-center border border-zinc-700 bg-zinc-800">
            img_03
          </div>
          <div className="flex items-center justify-center border border-zinc-700 bg-zinc-800">
            img_04
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-700 pt-2 text-[9px] text-zinc-400">
        Legacy template · Slow image load and cramped mobile spacing
      </div>
    </div>
  );
}

export function RedesignShowcaseSection({ onSelectProject }: RedesignShowcaseSectionProps) {
  const { content, contentLoaded, editMode, updateContent } = useSiteContent();
  const items = content.redesignShowcase.items;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const safeIdx = selectedIdx < items.length ? selectedIdx : 0;
  const active = items[safeIdx];
  const defaultItem = DEFAULT_SITE_CONTENT.redesignShowcase.items.find(
    (item) => item.id === active?.id,
  );

  const updatePercentFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    setSplitPercent(clamped);
  };

  if (!active) return null;

  return (
    <section
      id="redesigns"
      aria-labelledby="redesigns-heading"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Case Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#011962] sm:text-sm">
              <EditableText
                value={content.redesignShowcase.eyebrow}
                onChange={(val) =>
                  updateContent((p) => ({
                    ...p,
                    redesignShowcase: { ...p.redesignShowcase, eyebrow: val },
                  }))
                }
              />
            </p>
            <h2
              id="redesigns-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              <EditableText
                value={content.redesignShowcase.headlineLead}
                onChange={(val) =>
                  updateContent((p) => ({
                    ...p,
                    redesignShowcase: { ...p.redesignShowcase, headlineLead: val },
                  }))
                }
              />{' '}
              <em className="font-semibold italic text-[#011962]">
                <EditableText
                  value={content.redesignShowcase.headlineEmphasis}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      redesignShowcase: { ...p.redesignShowcase, headlineEmphasis: val },
                    }))
                  }
                />
              </em>
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#475569]">
              <EditableText
                value={content.redesignShowcase.intro}
                onChange={(val) =>
                  updateContent((p) => ({
                    ...p,
                    redesignShowcase: { ...p.redesignShowcase, intro: val },
                  }))
                }
                multiline
              />
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 self-start lg:self-auto"
            role="tablist"
            aria-label="Choose a website redesign example"
          >
            {items.map((item, idx) => {
              const selected = idx === safeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedIdx(idx);
                    setSplitPercent(50);
                  }}
                  className={`min-h-[42px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-white text-[#011962] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {item.clientLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Comparison Area */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Before / After Slider */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>{active.sector}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#011962]">
                  {splitPercent}% After visible
                </span>
              </div>

              {/* One-tap mobile & desktop comparison presets */}
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setSplitPercent(5)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    splitPercent <= 15
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    splitPercent > 15 && splitPercent < 85
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(95)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    splitPercent >= 85
                      ? 'bg-white text-[#011962] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  After
                </button>
              </div>
            </div>

            {editMode ? (
              /* In Edit Mode: show both Before and After side by side so either image can be replaced effortlessly */
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#EFF2F7]">
                  <div className="border-b border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
                    Before image
                  </div>
                  <EditableMedia
                    src={active.beforeImage}
                    alt={`${active.clientLabel} before redesign`}
                    defaultSrc={defaultItem?.beforeImage ?? ''}
                    onChangeSrc={(nextSrc) =>
                      updateContent((p) => ({
                        ...p,
                        redesignShowcase: {
                          ...p.redesignShowcase,
                          items: p.redesignShowcase.items.map((item, i) =>
                            i === safeIdx ? { ...item, beforeImage: nextSrc } : item
                          ),
                        },
                      }))
                    }
                    aspectClass="aspect-[4/3]"
                    fallbackRender={<LegacyBeforeMockup item={active} />}
                  />
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#EFF2F7]">
                  <div className="border-b border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#011962]">
                    After redesign image
                  </div>
                  <EditableMedia
                    src={active.afterImage}
                    alt={`${active.clientLabel} after redesign`}
                    defaultSrc={defaultItem?.afterImage ?? ''}
                    onChangeSrc={(nextSrc) =>
                      updateContent((p) => ({
                        ...p,
                        redesignShowcase: {
                          ...p.redesignShowcase,
                          items: p.redesignShowcase.items.map((item, i) =>
                            i === safeIdx ? { ...item, afterImage: nextSrc } : item
                          ),
                        },
                      }))
                    }
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              </div>
            ) : (
              /* Interactive Touch-Drag Split Comparison Viewport */
              <div
                ref={containerRef}
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  updatePercentFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!draggingRef.current) return;
                  updatePercentFromClientX(e.clientX);
                }}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerCancel={() => {
                  draggingRef.current = false;
                }}
                aria-busy={!contentLoaded}
                className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-xl border border-slate-200 bg-[#EFF2F7] select-none"
              >
                {!contentLoaded ? (
                  <div className="media-loading-shimmer absolute inset-0" aria-hidden="true" />
                ) : (
                  <>
                    {/* Base Layer: BEFORE */}
                    <div className="absolute inset-0">
                      {active.beforeImage ? (
                        <img
                          src={active.beforeImage}
                          alt={`${active.clientLabel} before redesign`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <LegacyBeforeMockup item={active} />
                      )}
                    </div>

                    {/* Top Clipped Layer: AFTER */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                    >
                      {active.afterImage ? (
                        <img
                          src={active.afterImage}
                          alt={`${active.clientLabel} after redesign`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center text-sm font-medium text-slate-500">
                          Add an after image in the editor
                        </div>
                      )}
                    </div>

                    {/* Corner Labels */}
                    <span className="pointer-events-none absolute left-3 top-3 rounded bg-[#0F172A]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                      After
                    </span>
                    <span className="pointer-events-none absolute right-3 top-3 rounded bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#0F172A] shadow-xs backdrop-blur-xs">
                      Before
                    </span>

                    {/* Vertical Divider & 44px Touch Drag Handle */}
                    <div
                      className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(1,25,98,0.25)]"
                      style={{ left: `${splitPercent}%` }}
                    >
                      <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#011962] shadow-md">
                        <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Accessible Keyboard / Touch Range Control */}
            {contentLoaded && !editMode && (
              <div className="mt-3 flex items-center gap-3">
                <span className="text-xs font-medium text-[#475569]">Before</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={splitPercent}
                  aria-label="Adjust before and after comparison slider"
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="h-2 flex-1 cursor-pointer accent-[#011962]"
                />
                <span className="text-xs font-medium text-[#011962]">After</span>
              </div>
            )}
          </div>

          {/* Right: Concrete Transformation Breakdown */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8F9FB] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#011962]">
                <EditableText
                  value={active.clientLabel}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      redesignShowcase: {
                        ...p.redesignShowcase,
                        items: p.redesignShowcase.items.map((item, i) =>
                          i === safeIdx ? { ...item, clientLabel: val } : item
                        ),
                      },
                    }))
                  }
                />
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#0F172A]">
                <EditableText
                  value={active.headline}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      redesignShowcase: {
                        ...p.redesignShowcase,
                        items: p.redesignShowcase.items.map((item, i) =>
                          i === safeIdx ? { ...item, headline: val } : item
                        ),
                      },
                    }))
                  }
                />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                <EditableText
                  value={active.summary}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      redesignShowcase: {
                        ...p.redesignShowcase,
                        items: p.redesignShowcase.items.map((item, i) =>
                          i === safeIdx ? { ...item, summary: val } : item
                        ),
                      },
                    }))
                  }
                  multiline
                />
              </p>

              <div className="mt-6 space-y-5 border-t border-slate-200 pt-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500">What held the old site back</p>
                  <ul className="mt-2.5 space-y-2">
                    {active.beforeNotes.map((note, nIdx) => (
                      <li key={nIdx} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                        <EditableText
                          value={note}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((item, i) =>
                                  i === safeIdx
                                    ? {
                                        ...item,
                                        beforeNotes: item.beforeNotes.map((b, bi) =>
                                          bi === nIdx ? val : b
                                        ),
                                      }
                                    : item
                                ),
                              },
                            }))
                          }
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#011962]">What the redesign changed</p>
                  <ul className="mt-2.5 space-y-2">
                    {active.afterNotes.map((note, nIdx) => (
                      <li key={nIdx} className="flex items-start gap-2 text-xs leading-relaxed text-[#0F172A]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#011962]" aria-hidden="true" />
                        <EditableText
                          value={note}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((item, i) =>
                                  i === safeIdx
                                    ? {
                                        ...item,
                                        afterNotes: item.afterNotes.map((a, ai) =>
                                          ai === nIdx ? val : a
                                        ),
                                      }
                                    : item
                                ),
                              },
                            }))
                          }
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-slate-200 pt-5">
              <a
                href="#contact"
                onClick={() => onSelectProject('Website redesign')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#011962] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                Request a website redesign quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
