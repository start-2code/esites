import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  Pencil,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import type { PortfolioProject } from '../types/siteContent';
import { EditableMedia, EditableText } from './EditablePrimitives';
import { PortfolioFallbackVisual } from './PortfolioVisuals';

interface WorkProcessFaqContactProps {
  selectedProjectType: string;
  onChangeProjectType: (val: string) => void;
}

type CategoryFilter = 'All' | 'Business' | 'Professional' | 'Specialist';

export function WorkProcessFaqContact({
  selectedProjectType,
  onChangeProjectType,
}: WorkProcessFaqContactProps) {
  const {
    content,
    contentLoaded,
    authStatus,
    editMode,
    setEditMode,
    setEditorOpen,
    updateContent,
  } = useSiteContent();

  // Portfolio filtering & Lightbox
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null);

  const filteredProjects =
    categoryFilter === 'All'
      ? content.work.projects
      : content.work.projects.filter((p) => p.category === categoryFilter);

  const lightboxIndex = content.work.projects.findIndex((p) => p.id === lightboxProjectId);
  const lightboxProject: PortfolioProject | null =
    lightboxIndex >= 0 ? content.work.projects[lightboxIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxProjectId) return;
      if (e.key === 'Escape') setLightboxProjectId(null);
      if (e.key === 'ArrowRight') {
        const next = (lightboxIndex + 1) % content.work.projects.length;
        setLightboxProjectId(content.work.projects[next].id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          (lightboxIndex - 1 + content.work.projects.length) % content.work.projects.length;
        setLightboxProjectId(content.work.projects[prev].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProjectId, lightboxIndex, content.work.projects]);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(content.faqs.items[0]?.id ?? null);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!selectedProjectType) {
      setFormError('Please select a project type.');
      return;
    }
    if (!trimmedMsg) {
      setFormError('Please tell us a little about what you would like to achieve.');
      return;
    }

    setFormError(null);
    setSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone,
          projectType: selectedProjectType,
          websiteUrl: url,
          message: trimmedMsg,
          honeypot,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        confirmationSent?: boolean;
      };
      if (!response.ok) throw new Error(payload.error ?? 'Your message could not be sent.');
      setConfirmationSent(payload.confirmationSent !== false);
      setSubmitted(true);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Your message could not be sent. Please try again.',
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Portfolio / Website Previews */}
      <section id="work" className="bg-[#F8F9FB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
                <EditableText
                  value={content.work.eyebrow}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, work: { ...p.work, eyebrow: val } }))
                  }
                />
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                <EditableText
                  value={content.work.headlineLead}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, work: { ...p.work, headlineLead: val } }))
                  }
                />{' '}
                <em className="font-semibold italic text-[#011962]">
                  <EditableText
                    value={content.work.headlineEmphasis}
                    onChange={(val) =>
                      updateContent((p) => ({ ...p, work: { ...p.work, headlineEmphasis: val } }))
                    }
                  />
                </em>
              </h2>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#475569]">
                <EditableText
                  value={content.work.intro}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, work: { ...p.work, intro: val } }))
                  }
                  multiline
                />
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1 self-start md:self-auto"
              role="group"
              aria-label="Filter website previews by sector"
            >
              {(['All', 'Business', 'Professional', 'Specialist'] as CategoryFilter[]).map(
                (cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      aria-pressed={active}
                      className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#011962] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const defaultProj = DEFAULT_SITE_CONTENT.work.projects.find(
                (item) => item.id === project.id,
              );

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#011962]/30"
                >
                  <div
                    onClick={() => {
                      if (!editMode && contentLoaded) setLightboxProjectId(project.id);
                    }}
                    className={!editMode ? 'cursor-pointer' : ''}
                  >
                    <EditableMedia
                      src={project.previewImage}
                      alt={project.imageAlt}
                      defaultSrc={defaultProj?.previewImage ?? ''}
                      onChangeSrc={(nextSrc) =>
                        updateContent((p) => ({
                          ...p,
                          work: {
                            ...p.work,
                            projects: p.work.projects.map((item) =>
                              item.id === project.id
                                ? { ...item, previewImage: nextSrc, fullImage: nextSrc }
                                : item
                            ),
                          },
                        }))
                      }
                      aspectClass="aspect-[4/3] border-b border-slate-200 bg-[#EFF2F7]"
                      fallbackRender={<PortfolioFallbackVisual project={project} />}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#475569]">
                        <EditableText
                          value={project.eyebrow}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              work: {
                                ...p.work,
                                projects: p.work.projects.map((item) =>
                                  item.id === project.id ? { ...item, eyebrow: val } : item
                                ),
                              },
                            }))
                          }
                        />
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A]">
                        <EditableText
                          value={project.title}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              work: {
                                ...p.work,
                                projects: p.work.projects.map((item) =>
                                  item.id === project.id ? { ...item, title: val } : item
                                ),
                              },
                            }))
                          }
                        />
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        <EditableText
                          value={project.description}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              work: {
                                ...p.work,
                                projects: p.work.projects.map((item) =>
                                  item.id === project.id ? { ...item, description: val } : item
                                ),
                              },
                            }))
                          }
                          multiline
                        />
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setLightboxProjectId(project.id)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#011962] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                      >
                        {project.linkLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
              <EditableText
                value={content.process.eyebrow}
                onChange={(val) =>
                  updateContent((p) => ({ ...p, process: { ...p.process, eyebrow: val } }))
                }
              />
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              <EditableText
                value={content.process.headlineLead}
                onChange={(val) =>
                  updateContent((p) => ({ ...p, process: { ...p.process, headlineLead: val } }))
                }
              />{' '}
              <em className="font-semibold italic text-[#011962]">
                <EditableText
                  value={content.process.headlineEmphasis}
                  onChange={(val) =>
                    updateContent((p) => ({
                      ...p,
                      process: { ...p.process, headlineEmphasis: val },
                    }))
                  }
                />
              </em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.process.steps.map((step, idx) => (
              <article
                key={step.id}
                className="border-t border-slate-300 pt-5"
              >
                <span className="font-mono text-sm font-semibold tabular-nums text-[#011962]">
                  {step.number}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold text-[#0F172A]">
                  <EditableText
                    value={step.title}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        process: {
                          ...p.process,
                          steps: p.process.steps.map((s, i) =>
                            i === idx ? { ...s, title: val } : s
                          ),
                        },
                      }))
                    }
                  />
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  <EditableText
                    value={step.description}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        process: {
                          ...p.process,
                          steps: p.process.steps.map((s, i) =>
                            i === idx ? { ...s, description: val } : s
                          ),
                        },
                      }))
                    }
                    multiline
                  />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="border-t border-slate-200 bg-[#F8F9FB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
                <EditableText
                  value={content.faqs.eyebrow}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, faqs: { ...p.faqs, eyebrow: val } }))
                  }
                />
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
                <EditableText
                  value={content.faqs.headlineLead}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, faqs: { ...p.faqs, headlineLead: val } }))
                  }
                />{' '}
                <em className="font-semibold italic text-[#011962]">
                  <EditableText
                    value={content.faqs.headlineEmphasis}
                    onChange={(val) =>
                      updateContent((p) => ({ ...p, faqs: { ...p.faqs, headlineEmphasis: val } }))
                    }
                  />
                </em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                <EditableText
                  value={content.faqs.intro}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, faqs: { ...p.faqs, intro: val } }))
                  }
                  multiline
                />
              </p>
            </div>

            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-8">
              {content.faqs.items.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="px-5 py-1 sm:px-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left text-base font-semibold text-[#0F172A] transition-colors hover:text-[#011962]"
                    >
                      <span>
                        <EditableText
                          value={item.question}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              faqs: {
                                ...p.faqs,
                                items: p.faqs.items.map((f, i) =>
                                  i === idx ? { ...f, question: val } : f
                                ),
                              },
                            }))
                          }
                        />
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#011962]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-[#475569]">
                        <EditableText
                          value={item.answer}
                          onChange={(val) =>
                            updateContent((p) => ({
                              ...p,
                              faqs: {
                                ...p.faqs,
                                items: p.faqs.items.map((f, i) =>
                                  i === idx ? { ...f, answer: val } : f
                                ),
                              },
                            }))
                          }
                          multiline
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Quote Form */}
      <section id="contact" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#475569] sm:text-sm">
                <EditableText
                  value={content.contact.eyebrow}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, contact: { ...p.contact, eyebrow: val } }))
                  }
                />
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                <EditableText
                  value={content.contact.headlineLead}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, contact: { ...p.contact, headlineLead: val } }))
                  }
                />{' '}
                <em className="font-semibold italic text-[#011962]">
                  <EditableText
                    value={content.contact.headlineEmphasis}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, headlineEmphasis: val },
                      }))
                    }
                  />
                </em>
              </h2>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-[#475569]">
                <EditableText
                  value={content.contact.intro}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, contact: { ...p.contact, intro: val } }))
                  }
                  multiline
                />
              </p>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="text-xs font-medium text-[#475569]">
                  <EditableText
                    value={content.contact.directEmailPrompt}
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, directEmailPrompt: val },
                      }))
                    }
                  />
                </p>
                <div className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-[#011962]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <EditableText
                    value={content.brand.email}
                    onChange={(val) =>
                      updateContent((p) => ({ ...p, brand: { ...p.brand, email: val } }))
                    }
                  />
                </div>
                <p className="mt-3 text-xs text-[#475569]">
                  <EditableText
                    value={content.brand.locationNote}
                    onChange={(val) =>
                      updateContent((p) => ({ ...p, brand: { ...p.brand, locationNote: val } }))
                    }
                  />
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8F9FB] p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="space-y-4 py-6" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#011962]/10 text-[#011962]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                    Enquiry sent
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    Thank you, {name}. Your request for <strong>{selectedProjectType}</strong> has
                    been received. We’ll be in touch shortly.
                    {confirmationSent
                      ? ` A confirmation has also been emailed to ${email}.`
                      : ' We couldn’t send an email confirmation, but your enquiry was received and we’ll be in touch shortly.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    <EditableText
                      value={content.contact.formTitle}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          contact: { ...p.contact, formTitle: val },
                        }))
                      }
                    />
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-[#0F172A]">
                      Your name
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                      />
                    </label>

                    <label className="block text-sm font-medium text-[#0F172A]">
                      Email address
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-[#0F172A]">
                    Contact number (optional)
                    <input
                      type="tel"
                      name="phone"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-[#0F172A]">
                      Project type
                      <select
                        name="project"
                        required
                        value={selectedProjectType}
                        onChange={(e) => onChangeProjectType(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                      >
                        <option value="">Select a project</option>
                        {content.contact.projectOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-sm font-medium text-[#0F172A]">
                      Current website URL
                      <input
                        type="url"
                        name="url"
                        inputMode="url"
                        placeholder="https:// (optional)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-[#0F172A]">
                    What would you like to achieve?
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your business, audience and what the new page, site or AI tool should do."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
                    />
                  </label>

                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label>
                      Leave this field empty
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  {formError && (
                    <p className="text-sm font-medium text-red-700" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#011962] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] sm:w-auto whitespace-nowrap shrink-0"
                  >
                    {sending ? 'Sending…' : content.contact.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8F9FB]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#011962] whitespace-nowrap shrink-0"
            >
              {content.brand.name}
            </a>
            <nav className="flex flex-wrap items-center gap-5 text-sm text-[#475569]" aria-label="Footer navigation">
              <a href="#services" className="hover:text-[#011962]">
                Services
              </a>
              <a href="#ai-solutions" className="hover:text-[#011962]">
                AI Solutions
              </a>
              <a href="#work" className="hover:text-[#011962]">
                Work
              </a>
              <a href="#process" className="hover:text-[#011962]">
                Process
              </a>
              <a href="#faqs" className="hover:text-[#011962]">
                FAQs
              </a>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {(authStatus === 'owner' || authStatus === 'admin' || authStatus === 'signed-out') && (
              <button
                type="button"
                onClick={() => {
                  setEditMode(authStatus === 'admin' || authStatus === 'owner' ? !editMode : true);
                  if (authStatus === 'admin' || authStatus === 'owner') setEditorOpen(true);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#011962] hover:text-[#011962] whitespace-nowrap shrink-0"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                {authStatus === 'admin' || authStatus === 'owner'
                  ? 'Customize text & images'
                  : 'Sign in to edit'}
              </button>
            )}
            <p className="text-xs text-[#475569]">
              © {new Date().getFullYear()} {content.brand.copyrightOwner}
            </p>
          </div>
        </div>
      </footer>

      {/* Touch-Friendly Full Layout Lightbox Modal */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} website layout preview`}
          onClick={() => setLightboxProjectId(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#475569]">
                  {lightboxProject.eyebrow}
                </p>
                <h3 className="truncate font-display text-lg font-bold text-[#0F172A]">
                  {lightboxProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      (lightboxIndex - 1 + content.work.projects.length) %
                      content.work.projects.length;
                    setLightboxProjectId(content.work.projects[prev].id);
                  }}
                  aria-label="Previous preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = (lightboxIndex + 1) % content.work.projects.length;
                    setLightboxProjectId(content.work.projects[next].id);
                  }}
                  aria-label="Next preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxProjectId(null)}
                  aria-label="Close preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#011962] text-white hover:bg-[#1E40AF]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-[#EFF2F7] p-4 sm:p-6">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                {lightboxProject.fullImage || lightboxProject.previewImage ? (
                  <img
                    src={lightboxProject.fullImage || lightboxProject.previewImage}
                    alt={lightboxProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                ) : (
                  <div className="aspect-[4/3]">
                    <PortfolioFallbackVisual project={lightboxProject} />
                  </div>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {lightboxProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
