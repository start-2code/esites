import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import { EditableMedia, EditableText } from './EditablePrimitives';

interface ServicesAndAiSectionProps {
  onSelectProject: (projectType: string) => void;
}

export function ServicesAndAiSection({ onSelectProject }: ServicesAndAiSectionProps) {
  const { content, updateContent } = useSiteContent();
  const [selectedSectorIdx, setSelectedSectorIdx] = useState(0);

  const useCases = content.aiSection.useCases;
  const activeCase = useCases[selectedSectorIdx < useCases.length ? selectedSectorIdx : 0];

  return (
    <>
      {/* The Essentials Strip */}
      <section aria-label="What a good website should do" className="border-b border-slate-200 bg-[#EFF2F7]/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wide text-[#475569]">
                <EditableText
                  value={content.essentials.eyebrow}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, essentials: { ...p.essentials, eyebrow: val } }))
                  }
                />
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                <EditableText
                  value={content.essentials.headlineLead}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      essentials: { ...p.essentials, headlineLead: val },
                    }))
                  }
                />{' '}
                <em className="font-semibold italic text-[#011962]">
                  <EditableText
                    value={content.essentials.headlineEmphasis}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        essentials: { ...p.essentials, headlineEmphasis: val },
                      }))
                    }
                  />
                </em>
              </h2>
            </div>

            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {content.essentials.points.map((pt, idx) => (
                <li
                  key={pt.id}
                  className="border-t border-slate-300 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[#011962]">
                    <EditableText
                      value={pt.label}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          essentials: {
                            ...p.essentials,
                            points: p.essentials.points.map((item, i) =>
                              i === idx ? { ...item, label: val } : item
                            ),
                          },
                        }))
                      }
                    />
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                    <EditableText
                      value={pt.text}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          essentials: {
                            ...p.essentials,
                            points: p.essentials.points.map((item, i) =>
                              i === idx ? { ...item, text: val } : item
                            ),
                          },
                        }))
                      }
                    />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Core Web Design & Development Services */}
      <section id="services" className="bg-[#F8F9FB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
              <EditableText
                value={content.services.eyebrow}
                onChange={(val) =>
                  updateContent((p) => ({ ...p, services: { ...p.services, eyebrow: val } }))
                }
              />
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              <EditableText
                value={content.services.headlineLead}
                onChange={(val) =>
                  updateContent((p) => ({ ...p, services: { ...p.services, headlineLead: val } }))
                }
              />{' '}
              <em className="font-semibold italic text-[#011962]">
                <EditableText
                  value={content.services.headlineEmphasis}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      services: { ...p.services, headlineEmphasis: val },
                    }))
                  }
                />
              </em>
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#475569]">
              <EditableText
                value={content.services.intro}
                onChange={(val) =>
                  updateContent((p) => ({ ...p, services: { ...p.services, intro: val } }))
                }
                multiline
              />
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {content.services.featured.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="grid grid-cols-1 items-stretch gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#011962]">
                        <EditableText
                          value={service.indexLabel}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((s, i) =>
                                  i === idx ? { ...s, indexLabel: val } : s
                                ),
                              },
                            }))
                          }
                        />
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                        <EditableText
                          value={service.title}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((s, i) =>
                                  i === idx ? { ...s, title: val } : s
                                ),
                              },
                            }))
                          }
                        />
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-[#475569]">
                        <EditableText
                          value={service.description}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((s, i) =>
                                  i === idx ? { ...s, description: val } : s
                                ),
                              },
                            }))
                          }
                          multiline
                        />
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                        {service.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#011962]"
                              aria-hidden="true"
                            />
                            <EditableText
                              value={bullet}
                              onChange={(val) =>
                                updateContent((p) => ({
                                  ...p,
                                  services: {
                                    ...p.services,
                                    featured: p.services.featured.map((s, i) =>
                                      i === idx
                                        ? {
                                            ...s,
                                            bullets: s.bullets.map((b, bi) =>
                                              bi === bIdx ? val : b
                                            ),
                                          }
                                        : s
                                    ),
                                  },
                                }))
                              }
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <a
                        href="#contact"
                        onClick={() => onSelectProject(service.projectOption)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#011962] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                      >
                        <EditableText
                          value={service.ctaLabel}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((s, i) =>
                                  i === idx ? { ...s, ctaLabel: val } : s
                                ),
                              },
                            }))
                          }
                        />
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className={`flex flex-col lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#EFF2F7]">
                      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-white px-3.5 py-2" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      </div>
                      <EditableMedia
                        src={service.image}
                        alt={service.imageAlt}
                        defaultSrc={
                          DEFAULT_SITE_CONTENT.services.featured.find((item) => item.id === service.id)
                            ?.image
                        }
                        onChangeSrc={(nextSrc) =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              featured: p.services.featured.map((s, i) =>
                                i === idx ? { ...s, image: nextSrc } : s
                              ),
                            },
                          }))
                        }
                        aspectClass="aspect-[4/3] lg:h-full"
                      />
                    </div>
                    <span className="mt-2.5 text-xs text-[#475569]">
                      <EditableText
                        value={service.caption}
                        onChange={(val) =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              featured: p.services.featured.map((s, i) =>
                                i === idx ? { ...s, caption: val } : s
                              ),
                            },
                          }))
                        }
                      />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Additional Services */}
          <div id="more-services" className="mt-14 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-wide text-[#475569]">
                  <EditableText
                    value={content.services.additionalEyebrow}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        services: { ...p.services, additionalEyebrow: val },
                      }))
                    }
                  />
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  <EditableText
                    value={content.services.additionalHeadlineLead}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        services: { ...p.services, additionalHeadlineLead: val },
                      }))
                    }
                  />{' '}
                  <em className="font-semibold italic text-[#011962]">
                    <EditableText
                      value={content.services.additionalHeadlineEmphasis}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          services: { ...p.services, additionalHeadlineEmphasis: val },
                        }))
                      }
                    />
                  </em>
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#475569]">
                <EditableText
                  value={content.services.additionalIntro}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      services: { ...p.services, additionalIntro: val },
                    }))
                  }
                  multiline
                />
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {content.services.additionalItems.map((item, idx) => (
                <li key={item.id} className="space-y-1.5">
                  <h4 className="font-display text-base font-semibold text-[#0F172A]">
                    <EditableText
                      value={item.title}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          services: {
                            ...p.services,
                            additionalItems: p.services.additionalItems.map((a, i) =>
                              i === idx ? { ...a, title: val } : a
                            ),
                          },
                        }))
                      }
                    />
                  </h4>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    <EditableText
                      value={item.description}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          services: {
                            ...p.services,
                            additionalItems: p.services.additionalItems.map((a, i) =>
                              i === idx ? { ...a, description: val } : a
                            ),
                          },
                        }))
                      }
                      multiline
                    />
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <a
                href="#contact"
                onClick={() => onSelectProject('Other service')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#011962] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <EditableText
                  value={content.services.additionalCta}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      services: { ...p.services, additionalCta: val },
                    }))
                  }
                />
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Practical AI for Small & Medium Businesses */}
      <section
        id="ai-solutions"
        aria-labelledby="ai-solutions-heading"
        className="border-y border-[#011962]/15 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Split: Proposition + Editorial Studio Photo */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#011962] sm:text-sm">
                  <EditableText
                    value={content.aiSection.eyebrow}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, eyebrow: val },
                      }))
                    }
                  />
                </p>

                <h2
                  id="ai-solutions-heading"
                  className="mt-3 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#0F172A] sm:text-4xl"
                >
                  <EditableText
                    value={content.aiSection.headlineLead}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, headlineLead: val },
                      }))
                    }
                  />{' '}
                  <em className="font-semibold italic text-[#011962]">
                    <EditableText
                      value={content.aiSection.headlineEmphasis}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: { ...p.aiSection, headlineEmphasis: val },
                        }))
                      }
                    />
                  </em>
                </h2>

                <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#475569] sm:text-lg">
                  <EditableText
                    value={content.aiSection.lead}
                    onChange={(val) =>
                      updateContent((p) => ({ ...p, aiSection: { ...p.aiSection, lead: val } }))
                    }
                    multiline
                  />
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={() => onSelectProject('AI rollout, training or custom tool')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#011962] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  <EditableText
                    value={content.aiSection.ctaLabel}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, ctaLabel: val },
                      }))
                    }
                  />
                </a>
                <a
                  href="#ai-use-cases"
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#011962] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                >
                  <EditableText
                    value={content.aiSection.secondaryCtaLabel}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, secondaryCtaLabel: val },
                      }))
                    }
                  />
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#EFF2F7]">
                <EditableMedia
                  src={content.aiSection.image}
                  alt={content.aiSection.imageAlt}
                  defaultSrc={DEFAULT_SITE_CONTENT.aiSection.image}
                  onChangeSrc={(nextSrc) =>
                    updateContent((p) => ({
                      ...p,
                      aiSection: { ...p.aiSection, image: nextSrc },
                    }))
                  }
                  aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto min-h-[240px]"
                />
              </div>
              <span className="mt-2.5 text-xs text-[#475569]">
                <EditableText
                  value={content.aiSection.imageCaption}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      aiSection: { ...p.aiSection, imageCaption: val },
                    }))
                  }
                />
              </span>
            </div>
          </div>

          {/* 3 Numbered AI Delivery Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.aiSection.pillars.map((pillar, idx) => (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8F9FB] p-6"
              >
                <div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#011962]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#0F172A]">
                    <EditableText
                      value={pillar.title}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            pillars: p.aiSection.pillars.map((item, i) =>
                              i === idx ? { ...item, title: val } : item
                            ),
                          },
                        }))
                      }
                    />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    <EditableText
                      value={pillar.description}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            pillars: p.aiSection.pillars.map((item, i) =>
                              i === idx ? { ...item, description: val } : item
                            ),
                          },
                        }))
                      }
                      multiline
                    />
                  </p>
                </div>

                <p className="mt-5 border-t border-slate-200 pt-3.5 text-xs font-medium text-[#011962]">
                  <EditableText
                    value={pillar.deliverable}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: {
                          ...p.aiSection,
                          pillars: p.aiSection.pillars.map((item, i) =>
                            i === idx ? { ...item, deliverable: val } : item
                          ),
                        },
                      }))
                    }
                  />
                </p>
              </article>
            ))}
          </div>

          {/* Interactive SME AI Use-Case Explorer */}
          <div id="ai-use-cases" className="mt-14 rounded-xl border border-slate-200 bg-[#F8F9FB] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  <EditableText
                    value={content.aiSection.useCasesHeading}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, useCasesHeading: val },
                      }))
                    }
                  />
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  <EditableText
                    value={content.aiSection.useCasesSubheading}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, useCasesSubheading: val },
                      }))
                    }
                  />
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5 rounded-lg bg-slate-200/70 p-1"
                role="tablist"
                aria-label="Business sector AI examples"
              >
                {useCases.map((uc, idx) => {
                  const selected = idx === (selectedSectorIdx < useCases.length ? selectedSectorIdx : 0);
                  return (
                    <button
                      key={uc.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedSectorIdx(idx)}
                      className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-white text-[#011962] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {uc.sector}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeCase && (
              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-4">
                  <p className="text-xs font-medium text-[#011962]">
                    {activeCase.sector} · Example engagement
                  </p>
                  <h4 className="font-display text-xl font-bold text-[#0F172A]">
                    <EditableText
                      value={activeCase.workflowTitle}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((u) =>
                              u.id === activeCase.id ? { ...u, workflowTitle: val } : u
                            ),
                          },
                        }))
                      }
                    />
                  </h4>
                  <p className="text-sm font-medium text-[#0F172A]">
                    Built:{' '}
                    <EditableText
                      value={activeCase.toolBuilt}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((u) =>
                              u.id === activeCase.id ? { ...u, toolBuilt: val } : u
                            ),
                          },
                        }))
                      }
                    />
                  </p>
                  <p className="text-sm text-[#475569]">
                    <EditableText
                      value={activeCase.savingSummary}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((u) =>
                              u.id === activeCase.id ? { ...u, savingSummary: val } : u
                            ),
                          },
                        }))
                      }
                    />
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold text-slate-500">Before</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      <EditableText
                        value={activeCase.beforeText}
                        onChange={(val) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.map((u) =>
                                u.id === activeCase.id ? { ...u, beforeText: val } : u
                              ),
                            },
                          }))
                        }
                        multiline
                      />
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#011962]/20 bg-white p-5">
                    <p className="text-xs font-semibold text-[#011962]">With practical AI</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                      <EditableText
                        value={activeCase.afterText}
                        onChange={(val) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.map((u) =>
                                u.id === activeCase.id ? { ...u, afterText: val } : u
                              ),
                            },
                          }))
                        }
                        multiline
                      />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
