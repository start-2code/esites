import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Pencil, Play } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import { EditableMedia, EditableText } from './EditablePrimitives';

interface HeroSectionProps {
  onSelectProject: (projectType: string) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const {
    content,
    authStatus,
    editMode,
    editorOpen,
    setEditMode,
    setEditorOpen,
    updateContent,
  } = useSiteContent();
  const slides = content.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const safeIndex = activeIndex < slides.length ? activeIndex : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    if (paused || editMode || editorOpen || slides.length <= 1) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, editMode, editorOpen, slides.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const updateSlide = (patch: Partial<typeof current>) => {
    updateContent((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s, idx) => (idx === safeIndex ? { ...s, ...patch } : s)),
    }));
  };

  const slideProjectMap = ['New website', 'New website', 'Website redesign', 'Landing page'];

  return (
    <section
      id="top"
      aria-label="Web design and AI services overview"
      className="border-b border-[#011962]/10 bg-white"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
                <EditableText
                  value={current.eyebrow}
                  onChange={(val) => updateSlide({ eyebrow: val })}
                  label="Hero eyebrow"
                />
              </p>

              {safeIndex === 0 ? (
                <h1 className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#0F172A]">
                  <EditableText
                    value={current.headlineLead}
                    onChange={(val) => updateSlide({ headlineLead: val })}
                    label="Headline start"
                  />{' '}
                  <em className="font-semibold italic text-[#011962]">
                    <EditableText
                      value={current.headlineEmphasis}
                      onChange={(val) => updateSlide({ headlineEmphasis: val })}
                      label="Headline emphasis"
                    />
                  </em>
                </h1>
              ) : (
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#0F172A]">
                  <EditableText
                    value={current.headlineLead}
                    onChange={(val) => updateSlide({ headlineLead: val })}
                    label="Headline start"
                  />{' '}
                  <em className="font-semibold italic text-[#011962]">
                    <EditableText
                      value={current.headlineEmphasis}
                      onChange={(val) => updateSlide({ headlineEmphasis: val })}
                      label="Headline emphasis"
                    />
                  </em>
                </h2>
              )}

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#475569] sm:text-lg">
                <EditableText
                  value={current.lead}
                  onChange={(val) => updateSlide({ lead: val })}
                  multiline
                  label="Hero lead description"
                />
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={() => onSelectProject(slideProjectMap[safeIndex] ?? 'New website')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#011962] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011962]"
                >
                  <EditableText
                    value={current.primaryCta}
                    onChange={(val) => updateSlide({ primaryCta: val })}
                    label="Primary CTA text"
                  />
                </a>

                <a
                  href={current.secondaryHref}
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#011962] underline-offset-4 transition-colors hover:underline whitespace-nowrap shrink-0"
                >
                  <EditableText
                    value={current.secondaryCta}
                    onChange={(val) => updateSlide({ secondaryCta: val })}
                    label="Secondary link text"
                  />
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-4 text-xs font-medium text-[#475569]">
              <span className="h-px w-6 bg-[#011962]/40" aria-hidden="true" />
              <EditableText
                value={current.note}
                onChange={(val) => updateSlide({ note: val })}
                label="Hero footer note"
              />
            </div>
          </div>

          {/* Right Column: Dominant Visual Showcase */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#EFF2F7] shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <span className="font-mono text-[11px] tabular-nums text-slate-500">
                  {content.brand.name}
                </span>
              </div>

              <EditableMedia
                src={current.image}
                alt={current.imageAlt}
                defaultSrc={DEFAULT_SITE_CONTENT.heroSlides[safeIndex]?.image}
                onChangeSrc={(nextSrc) => updateSlide({ image: nextSrc })}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[240px]"
                priority={safeIndex === 0}
              />
            </div>
          </div>
        </div>

        {/* Touch-Friendly Hero Slide Controls + Studio Editor Switch */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <div className="flex items-center gap-2" role="group" aria-label="Choose a hero slide">
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#011962] text-white'
                      : 'border border-slate-200 bg-[#F8F9FB] text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
            <span className="ml-2 hidden font-mono text-xs tabular-nums text-slate-500 sm:inline">
              Slide {safeIndex + 1} of {slides.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A] whitespace-nowrap shrink-0"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>

            {(authStatus === 'owner' || authStatus === 'admin') && (
              <button
                type="button"
                onClick={() => setEditMode(authStatus === 'admin' || authStatus === 'owner' ? !editMode : true)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  editMode
                    ? 'border-[#011962] bg-[#011962]/10 text-[#011962]'
                    : 'border-slate-200 bg-[#F8F9FB] text-[#0F172A] hover:border-[#011962]/40'
                }`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                {authStatus === 'admin' || authStatus === 'owner'
                  ? editMode
                    ? 'Editing active'
                    : 'Edit text & images'
                  : ''}
              </button>
            )}

            {editMode && (
              <button
                type="button"
                onClick={() => setEditorOpen(true)}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Open Studio Panel
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
