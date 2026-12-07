import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Download,
  ImagePlus,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { type EditorTab, useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import type {
  AdditionalService,
  AiPillar,
  AiUseCase,
  FaqItem,
  PortfolioProject,
  ProcessStep,
  RedesignComparison,
  ServiceOffering,
} from '../types/siteContent';
import { readAndOptimizeImage } from '../utils/imageUpload';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'brand', label: 'Brand & Hero' },
  { id: 'services', label: 'Services' },
  { id: 'ai', label: 'AI Offering' },
  { id: 'work', label: 'Portfolio' },
  { id: 'process', label: 'Process & FAQs' },
  { id: 'export', label: 'Backup / Reset' },
  { id: 'adminRequests', label: 'Admin requests' },
];

function createCardId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function AddCardButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[36px] items-center gap-1 rounded-md bg-[#011962] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF]"
    >
      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </button>
  );
}

function DeleteCardButton({
  label,
  onDelete,
}: {
  label: string;
  onDelete: () => void;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!confirmOpen) return;
    cancelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setConfirmOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [confirmOpen]);

  const closeDialog = () => {
    setConfirmOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Delete ${label}`}
        onClick={() => setConfirmOpen(true)}
        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-red-200 bg-white px-3 text-xs font-medium text-red-700 hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Delete
      </button>
      {confirmOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-card-title"
            aria-describedby="delete-card-description"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                closeDialog();
              }
            }}
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <h2 id="delete-card-title" className="font-display text-lg font-bold text-slate-900">
              Delete this card?
            </h2>
            <p id="delete-card-description" className="mt-2 break-words text-sm text-slate-600">
              “{label}” will be removed from the public site. Its image file will not be deleted.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                ref={cancelRef}
                type="button"
                onClick={closeDialog}
                className="min-h-10 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete();
                  setConfirmOpen(false);
                }}
                className="min-h-10 rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
              >
                Delete card
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ImageFieldControl({
  label,
  value,
  defaultValue,
  onChange,
}: {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextUrl: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const optimized = await readAndOptimizeImage(file);
      onChange(optimized);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0F172A]">{label}</span>
        {defaultValue !== undefined && value !== defaultValue && (
          <button
            type="button"
            onClick={() => onChange(defaultValue)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#011962] hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div className="mt-2 flex items-center gap-3">
        <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded border border-slate-200 bg-white">
          {value ? (
            <img
              key={value}
              src={value}
              alt={label}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="h-5 w-5 text-slate-400" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={onFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#011962] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {busy ? 'Processing...' : 'Upload image'}
            </button>
          </div>
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste image URL..."
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0F172A] focus:border-[#011962] focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function AdminRequestsPanel() {
  const [requests, setRequests] = useState<
    { userId: string; email: string; requestedAt: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [processingUserId, setProcessingUserId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setMessage(null);
    try {
      const response = await fetch('/api/admin/requests', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      const payload = (await response.json().catch(() => ({}))) as {
        requests?: { userId: string; email: string; requestedAt: string }[];
        error?: string;
      };
      if (!response.ok) throw new Error(payload.error ?? 'Could not load access requests.');
      setRequests(payload.requests ?? []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not load access requests.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRequests();
  }, [loadRequests]);

  const reviewRequest = async (userId: string, decision: 'approve' | 'reject') => {
    setProcessingUserId(userId);
    setMessage(null);
    try {
      const response = await fetch(
        `/api/admin/requests/${encodeURIComponent(userId)}/review`,
        {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ decision }),
        },
      );
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Could not update the access request.');
      await loadRequests();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not update the access request.');
    } finally {
      setProcessingUserId(null);
    }
  };

  return (
    <section className="space-y-4">
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">Admin access requests</h3>
        <p className="mt-1 text-sm text-slate-600">
          Only the original administrator can approve or reject requests.
        </p>
      </div>

      {message && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="alert">
          {message}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-slate-600" role="status">Loading requests…</p>
      ) : requests.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          There are no pending requests.
        </p>
      ) : (
        <ul className="space-y-3">
          {requests.map((request) => (
            <li
              key={request.userId}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-4"
            >
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold text-slate-900">{request.email}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Requested {new Date(request.requestedAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={processingUserId !== null}
                  onClick={() => void reviewRequest(request.userId, 'approve')}
                  className="min-h-9 rounded-md bg-[#011962] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  {processingUserId === request.userId ? 'Saving…' : 'Approve'}
                </button>
                <button
                  type="button"
                  disabled={processingUserId !== null}
                  onClick={() => void reviewRequest(request.userId, 'reject')}
                  className="min-h-9 rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                >
                  Reject
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={() => void loadRequests()}
        disabled={loading}
        className="text-sm font-semibold text-[#011962] underline disabled:opacity-60"
      >
        Refresh requests
      </button>
    </section>
  );
}

export function SiteEditorDrawer() {
  const {
    content,
    authStatus,
    saveStatus,
    editMode,
    setEditMode,
    editorOpen,
    setEditorOpen,
    editorTab,
    setEditorTab,
    storageWarning,
    clearStorageWarning,
    updateContent,
    resetAllContent,
    importContentJson,
  } = useSiteContent();

  const [jsonImportText, setJsonImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const isOwner = authStatus === 'owner';
  const visibleTabs = isOwner ? TABS : TABS.filter((tab) => tab.id !== 'adminRequests');

  if (!editorOpen) return null;

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'esites-co-uk-content.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Site Content and Image Studio"
      onClick={() => setEditorOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Content &amp; Image Studio
            </h2>
            <p className="text-xs text-[#475569]">
              Changes save to the shared website automatically. Turn on inline mode to click any text on the page.
            </p>
            <p className="mt-1 text-xs font-medium text-[#011962]" role="status" aria-live="polite">
              {saveStatus === 'saving'
                ? 'Saving changes…'
                : saveStatus === 'saved'
                  ? 'All changes saved'
                  : saveStatus === 'error'
                    ? 'Changes could not be saved'
                    : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditorOpen(false)}
            aria-label="Close studio panel"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50 shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Inline Mode Banner + Tabs */}
        <div className="border-b border-slate-200 bg-[#F8F9FB] px-5 py-3 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#0F172A]">
              Direct page click-to-edit &amp; image buttons
            </span>
            <button
              type="button"
              onClick={() => setEditMode(!editMode)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                editMode
                  ? 'bg-[#011962] text-white'
                  : 'border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              {editMode ? 'Inline Edit: ON' : 'Turn Inline Edit ON'}
            </button>
          </div>

          <div className="flex gap-1 overflow-x-auto pb-1" role="tablist">
            {visibleTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={editorTab === t.id}
                onClick={() => setEditorTab(t.id)}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  editorTab === t.id
                    ? 'bg-white text-[#011962] shadow-xs border border-slate-200'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {storageWarning && (
            <div className="flex items-center justify-between gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <span>{storageWarning}</span>
              <button type="button" onClick={clearStorageWarning} className="font-semibold underline">
                Dismiss
              </button>
            </div>
          )}
        </div>

        {/* Tab Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {editorTab === 'brand' && (
            <>
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-[#0F172A]">Brand Details</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="text-xs font-medium text-[#475569]">
                    Brand Name / Domain
                    <input
                      type="text"
                      value={content.brand.name}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          brand: { ...p.brand, name: e.target.value, copyrightOwner: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                    />
                  </label>
                  <label className="text-xs font-medium text-[#475569]">
                    Contact Email
                    <input
                      type="email"
                      value={content.brand.email}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          brand: { ...p.brand, email: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                    />
                  </label>
                </div>

                <ImageFieldControl
                  label="Custom Header Logo (leave empty for crisp wordmark)"
                  value={content.brand.logoImage}
                  defaultValue={DEFAULT_SITE_CONTENT.brand.logoImage}
                  onChange={(val) =>
                    updateContent((p) => ({ ...p, brand: { ...p.brand, logoImage: val } }))
                  }
                />
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-5">
                <h3 className="font-display text-base font-bold text-[#0F172A]">Hero Slides</h3>
                {content.heroSlides.map((slide, idx) => (
                  <div key={slide.id} className="space-y-3 rounded-lg border border-slate-200 p-4">
                    <p className="font-mono text-xs font-semibold text-[#011962]">
                      Slide 0{idx + 1}
                    </p>
                    <label className="block text-xs font-medium text-[#475569]">
                      Headline (Main + Emphasized)
                      <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={slide.headlineLead}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              heroSlides: p.heroSlides.map((s, i) =>
                                i === idx ? { ...s, headlineLead: e.target.value } : s
                              ),
                            }))
                          }
                          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                        <input
                          type="text"
                          value={slide.headlineEmphasis}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              heroSlides: p.heroSlides.map((s, i) =>
                                i === idx ? { ...s, headlineEmphasis: e.target.value } : s
                              ),
                            }))
                          }
                          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                      </div>
                    </label>
                    <label className="block text-xs font-medium text-[#475569]">
                      Lead Paragraph
                      <textarea
                        rows={2}
                        value={slide.lead}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            heroSlides: p.heroSlides.map((s, i) =>
                              i === idx ? { ...s, lead: e.target.value } : s
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                      />
                    </label>
                    <ImageFieldControl
                      label={`Slide 0${idx + 1} Preview Image`}
                      value={slide.image}
                      defaultValue={DEFAULT_SITE_CONTENT.heroSlides[idx]?.image}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          heroSlides: p.heroSlides.map((s, i) =>
                            i === idx ? { ...s, image: val } : s
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {editorTab === 'services' && (
            <div className="space-y-5">
              <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Featured Website Services ({content.services.featured.length})
                  </h3>
                  <AddCardButton
                    label="Add service"
                    onClick={() =>
                      updateContent((p) => {
                        const service: ServiceOffering = {
                          id: createCardId('service'),
                          indexLabel: 'New service',
                          title: 'New service',
                          description: '',
                          bullets: [],
                          ctaLabel: 'Request a quote',
                          projectOption: 'New website',
                          caption: 'Website design preview',
                          image: '',
                          imageAlt: '',
                        };
                        return {
                          ...p,
                          services: {
                            ...p.services,
                            featured: [...p.services.featured, service],
                          },
                        };
                      })
                    }
                  />
                </div>

                {content.services.featured.map((srv) => (
                  <div key={srv.id} className="space-y-3 rounded-lg border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#475569]">{srv.title || 'New service'}</p>
                      <DeleteCardButton
                        label={srv.title || 'service'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              featured: p.services.featured.filter((item) => item.id !== srv.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-[#475569]">
                        Card label
                        <input
                          type="text"
                          value={srv.indexLabel}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((item) =>
                                  item.id === srv.id ? { ...item, indexLabel: e.target.value } : item
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                      </label>
                      <label className="block text-xs font-medium text-[#475569]">
                        Title
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((item) =>
                                  item.id === srv.id ? { ...item, title: e.target.value } : item
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                      </label>
                    </div>
                    <label className="block text-xs font-medium text-[#475569]">
                      Description
                      <textarea
                        rows={3}
                        value={srv.description}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              featured: p.services.featured.map((item) =>
                                item.id === srv.id ? { ...item, description: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                      />
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-[#475569]">
                        Button label
                        <input
                          type="text"
                          value={srv.ctaLabel}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((item) =>
                                  item.id === srv.id ? { ...item, ctaLabel: e.target.value } : item
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                      </label>
                      <label className="block text-xs font-medium text-[#475569]">
                        Enquiry project type
                        <input
                          type="text"
                          value={srv.projectOption}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              services: {
                                ...p.services,
                                featured: p.services.featured.map((item) =>
                                  item.id === srv.id ? { ...item, projectOption: e.target.value } : item
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                        />
                      </label>
                    </div>
                    <ImageFieldControl
                      label={`${srv.indexLabel || 'Service'} preview image`}
                      value={srv.image}
                      defaultValue={DEFAULT_SITE_CONTENT.services.featured.find((item) => item.id === srv.id)?.image}
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          services: {
                            ...p.services,
                            featured: p.services.featured.map((item) =>
                              item.id === srv.id ? { ...item, image: val } : item
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </section>

              <section className="space-y-4 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Additional Services ({content.services.additionalItems.length})
                  </h3>
                  <AddCardButton
                    label="Add additional service"
                    onClick={() =>
                      updateContent((p) => {
                        const service: AdditionalService = {
                          id: createCardId('additional-service'),
                          title: 'New service',
                          description: '',
                        };
                        return {
                          ...p,
                          services: {
                            ...p.services,
                            additionalItems: [...p.services.additionalItems, service],
                          },
                        };
                      })
                    }
                  />
                </div>
                {content.services.additionalItems.map((service) => (
                  <div key={service.id} className="space-y-2 rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label="Additional service title"
                        value={service.title}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              additionalItems: p.services.additionalItems.map((item) =>
                                item.id === service.id ? { ...item, title: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-[#0F172A]"
                      />
                      <DeleteCardButton
                        label={service.title || 'additional service'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            services: {
                              ...p.services,
                              additionalItems: p.services.additionalItems.filter(
                                (item) => item.id !== service.id
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label="Additional service description"
                      value={service.description}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          services: {
                            ...p.services,
                            additionalItems: p.services.additionalItems.map((item) =>
                              item.id === service.id ? { ...item, description: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                  </div>
                ))}
              </section>
            </div>
          )}

          {editorTab === 'ai' && (
            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                SME AI Offering Section
              </h3>
              <label className="block text-xs font-medium text-[#475569]">
                Headline
                <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={content.aiSection.headlineLead}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, headlineLead: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                  />
                  <input
                    type="text"
                    value={content.aiSection.headlineEmphasis}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        aiSection: { ...p.aiSection, headlineEmphasis: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
              </label>

              <label className="block text-xs font-medium text-[#475569]">
                Lead Copy
                <textarea
                  rows={3}
                  value={content.aiSection.lead}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      aiSection: { ...p.aiSection, lead: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A]"
                />
              </label>

              <ImageFieldControl
                label="AI Section Workshop Image"
                value={content.aiSection.image}
                defaultValue={DEFAULT_SITE_CONTENT.aiSection.image}
                onChange={(val) =>
                  updateContent((p) => ({
                    ...p,
                    aiSection: { ...p.aiSection, image: val },
                  }))
                }
              />

              <section className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    AI Service Pillars ({content.aiSection.pillars.length})
                  </p>
                  <AddCardButton
                    label="Add pillar"
                    onClick={() =>
                      updateContent((p) => {
                        const pillar: AiPillar = {
                          id: createCardId('ai-pillar'),
                          number: `${String(p.aiSection.pillars.length + 1).padStart(2, '0')}.`,
                          title: 'New pillar',
                          description: '',
                          deliverable: '',
                        };
                        return {
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            pillars: [...p.aiSection.pillars, pillar],
                          },
                        };
                      })
                    }
                  />
                </div>
                {content.aiSection.pillars.map((pillar) => (
                  <div key={pillar.id} className="space-y-2 rounded-lg border border-slate-200 p-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        aria-label="AI pillar number"
                        value={pillar.number}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              pillars: p.aiSection.pillars.map((item) =>
                                item.id === pillar.id ? { ...item, number: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="w-20 rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                      <input
                        type="text"
                        aria-label="AI pillar title"
                        value={pillar.title}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              pillars: p.aiSection.pillars.map((item) =>
                                item.id === pillar.id ? { ...item, title: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-[#0F172A]"
                      />
                      <DeleteCardButton
                        label={pillar.title || 'AI pillar'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              pillars: p.aiSection.pillars.filter((item) => item.id !== pillar.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label="AI pillar description"
                      value={pillar.description}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            pillars: p.aiSection.pillars.map((item) =>
                              item.id === pillar.id ? { ...item, description: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                    <input
                      type="text"
                      aria-label="AI pillar deliverable"
                      value={pillar.deliverable}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            pillars: p.aiSection.pillars.map((item) =>
                              item.id === pillar.id ? { ...item, deliverable: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                  </div>
                ))}
              </section>

              <section className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    AI Sector Examples ({content.aiSection.useCases.length})
                  </p>
                  <AddCardButton
                    label="Add sector example"
                    onClick={() =>
                      updateContent((p) => {
                        const useCase: AiUseCase = {
                          id: createCardId('ai-example'),
                          sector: 'New sector',
                          workflowTitle: 'New workflow example',
                          beforeText: '',
                          afterText: '',
                          toolBuilt: '',
                          savingSummary: '',
                        };
                        return {
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: [...p.aiSection.useCases, useCase],
                          },
                        };
                      })
                    }
                  />
                </div>
                {content.aiSection.useCases.map((useCase) => (
                  <div key={useCase.id} className="space-y-2 rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label="Sector name"
                        value={useCase.sector}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.map((item) =>
                                item.id === useCase.id ? { ...item, sector: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-[#0F172A]"
                      />
                      <DeleteCardButton
                        label={useCase.sector || 'sector example'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.filter((item) => item.id !== useCase.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <input
                      type="text"
                      aria-label="Workflow title"
                      value={useCase.workflowTitle}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((item) =>
                              item.id === useCase.id
                                ? { ...item, workflowTitle: e.target.value }
                                : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                    />
                    <textarea
                      rows={2}
                      aria-label="Before example"
                      value={useCase.beforeText}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((item) =>
                              item.id === useCase.id ? { ...item, beforeText: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                    <textarea
                      rows={2}
                      aria-label="After example"
                      value={useCase.afterText}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          aiSection: {
                            ...p.aiSection,
                            useCases: p.aiSection.useCases.map((item) =>
                              item.id === useCase.id ? { ...item, afterText: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        aria-label="Tool built"
                        value={useCase.toolBuilt}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.map((item) =>
                                item.id === useCase.id ? { ...item, toolBuilt: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        aria-label="Time-saving summary"
                        value={useCase.savingSummary}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            aiSection: {
                              ...p.aiSection,
                              useCases: p.aiSection.useCases.map((item) =>
                                item.id === useCase.id
                                  ? { ...item, savingSummary: e.target.value }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                      />
                    </div>
                  </div>
                ))}
              </section>
            </div>
          )}

          {editorTab === 'work' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Website Previews ({content.work.projects.length})
                </h3>
                <AddCardButton
                  label="Add project"
                  onClick={() =>
                    updateContent((p) => {
                      const project: PortfolioProject = {
                        id: createCardId('project'),
                        category: 'Business',
                        eyebrow: 'Website preview',
                        title: 'New project',
                        description: '',
                        previewImage: '',
                        fullImage: '',
                        imageAlt: 'Website preview',
                        linkLabel: 'View full layout',
                      };
                      return {
                        ...p,
                        work: { ...p.work, projects: [...p.work.projects, project] },
                      };
                    })
                  }
                />
              </div>
              {content.work.projects.map((proj) => (
                <div key={proj.id} className="space-y-3 rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex-1 text-xs font-semibold text-slate-600">
                      {proj.title || 'New project'}
                    </span>
                    <DeleteCardButton
                      label={proj.title || 'project'}
                      onDelete={() =>
                        updateContent((p) => ({
                          ...p,
                          work: {
                            ...p.work,
                            projects: p.work.projects.filter((item) => item.id !== proj.id),
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <label className="text-xs font-medium text-[#475569]">
                      Project Title
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            work: {
                              ...p.work,
                                projects: p.work.projects.map((item) =>
                                  item.id === proj.id ? { ...item, title: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                    <label className="text-xs font-medium text-[#475569]">
                      Category Tag
                      <input
                        type="text"
                        value={proj.eyebrow}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            work: {
                              ...p.work,
                                projects: p.work.projects.map((item) =>
                                  item.id === proj.id ? { ...item, eyebrow: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-medium text-[#475569]">
                    Category
                    <select
                      value={proj.category}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          work: {
                            ...p.work,
                            projects: p.work.projects.map((item) =>
                              item.id === proj.id
                                ? {
                                    ...item,
                                    category: e.target.value as PortfolioProject['category'],
                                  }
                                : item
                            ),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-[#0F172A]"
                    >
                      <option value="Business">Business</option>
                      <option value="Professional">Professional</option>
                      <option value="Specialist">Specialist</option>
                    </select>
                  </label>

                  <label className="block text-xs font-medium text-[#475569]">
                    Summary
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          work: {
                            ...p.work,
                              projects: p.work.projects.map((item) =>
                                item.id === proj.id ? { ...item, description: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <label className="text-xs font-medium text-[#475569]">
                      Image description
                      <input
                        type="text"
                        value={proj.imageAlt}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            work: {
                              ...p.work,
                              projects: p.work.projects.map((item) =>
                                item.id === proj.id ? { ...item, imageAlt: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                    <label className="text-xs font-medium text-[#475569]">
                      Link button label
                      <input
                        type="text"
                        value={proj.linkLabel}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            work: {
                              ...p.work,
                              projects: p.work.projects.map((item) =>
                                item.id === proj.id ? { ...item, linkLabel: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                  </div>

                  <ImageFieldControl
                    label={`${proj.title} Preview Image`}
                    value={proj.previewImage}
                    defaultValue={
                      DEFAULT_SITE_CONTENT.work.projects.find((item) => item.id === proj.id)
                        ?.previewImage ?? ''
                    }
                    onChange={(val) =>
                      updateContent((p) => ({
                        ...p,
                        work: {
                          ...p.work,
                          projects: p.work.projects.map((item) =>
                            item.id === proj.id
                              ? { ...item, previewImage: val, fullImage: val }
                              : item
                          ),
                        },
                      }))
                    }
                  />
                </div>
              ))}

              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Before &amp; After Redesigns ({content.redesignShowcase.items.length})
                  </h3>
                  <AddCardButton
                    label="Add redesign"
                    onClick={() =>
                      updateContent((p) => {
                        const item: RedesignComparison = {
                          id: createCardId('redesign'),
                          clientLabel: 'New project',
                          sector: 'New sector',
                          headline: 'New redesign',
                          summary: '',
                          beforeNotes: [],
                          afterNotes: [],
                          beforeImage: '',
                          afterImage: '',
                          legacyTheme: 'blank',
                        };
                        return {
                          ...p,
                          redesignShowcase: {
                            ...p.redesignShowcase,
                            items: [...p.redesignShowcase.items, item],
                          },
                        };
                      })
                    }
                  />
                </div>
                {content.redesignShowcase.items.map((item) => (
                  <div key={item.id} className="space-y-3 rounded-lg border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-600">
                        {item.clientLabel || 'New project'}
                      </p>
                      <DeleteCardButton
                        label={item.clientLabel || 'redesign'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            redesignShowcase: {
                              ...p.redesignShowcase,
                              items: p.redesignShowcase.items.filter((entry) => entry.id !== item.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <label className="text-xs font-medium text-[#475569]">
                        Client Name
                        <input
                          type="text"
                          value={item.clientLabel}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((entry) =>
                                  entry.id === item.id
                                    ? { ...entry, clientLabel: e.target.value }
                                    : entry
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                        />
                      </label>
                      <label className="text-xs font-medium text-[#475569]">
                        Sector
                        <input
                          type="text"
                          value={item.sector}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((entry) =>
                                  entry.id === item.id
                                    ? { ...entry, sector: e.target.value }
                                    : entry
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                        />
                      </label>
                    </div>
                    <label className="block text-xs font-medium text-[#475569]">
                      Headline
                      <input
                        type="text"
                        value={item.headline}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            redesignShowcase: {
                              ...p.redesignShowcase,
                              items: p.redesignShowcase.items.map((entry) =>
                                entry.id === item.id
                                  ? { ...entry, headline: e.target.value }
                                  : entry
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#475569]">
                      Summary
                      <textarea
                        rows={3}
                        value={item.summary}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            redesignShowcase: {
                              ...p.redesignShowcase,
                              items: p.redesignShowcase.items.map((entry) =>
                                entry.id === item.id
                                  ? { ...entry, summary: e.target.value }
                                  : entry
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <label className="text-xs font-medium text-[#475569]">
                        Before notes, one per line
                        <textarea
                          rows={3}
                          value={item.beforeNotes.join('\n')}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((entry) =>
                                  entry.id === item.id
                                    ? {
                                        ...entry,
                                        beforeNotes: e.target.value.split('\n').filter(Boolean),
                                      }
                                    : entry
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                        />
                      </label>
                      <label className="text-xs font-medium text-[#475569]">
                        After notes, one per line
                        <textarea
                          rows={3}
                          value={item.afterNotes.join('\n')}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              redesignShowcase: {
                                ...p.redesignShowcase,
                                items: p.redesignShowcase.items.map((entry) =>
                                  entry.id === item.id
                                    ? {
                                        ...entry,
                                        afterNotes: e.target.value.split('\n').filter(Boolean),
                                      }
                                    : entry
                                ),
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                        />
                      </label>
                    </div>
                    <label className="block text-xs font-medium text-[#475569]">
                      Before preview style when no image is set
                      <select
                        value={item.legacyTheme}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            redesignShowcase: {
                              ...p.redesignShowcase,
                              items: p.redesignShowcase.items.map((entry) =>
                                entry.id === item.id
                                  ? {
                                      ...entry,
                                      legacyTheme: e.target.value as RedesignComparison['legacyTheme'],
                                    }
                                  : entry
                              ),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-[#0F172A]"
                      >
                        <option value="blank">Blank placeholder</option>
                        <option value="trades">Trades</option>
                        <option value="advisory">Advisory</option>
                        <option value="studio">Studio</option>
                      </select>
                    </label>
                    <ImageFieldControl
                      label={`${item.clientLabel} — BEFORE Image`}
                      value={item.beforeImage}
                      defaultValue={
                        DEFAULT_SITE_CONTENT.redesignShowcase.items.find((entry) => entry.id === item.id)
                          ?.beforeImage ?? ''
                      }
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          redesignShowcase: {
                            ...p.redesignShowcase,
                            items: p.redesignShowcase.items.map((entry) =>
                              entry.id === item.id ? { ...entry, beforeImage: val } : entry
                            ),
                          },
                        }))
                      }
                    />
                    <ImageFieldControl
                      label={`${item.clientLabel} — AFTER Image`}
                      value={item.afterImage}
                      defaultValue={
                        DEFAULT_SITE_CONTENT.redesignShowcase.items.find((entry) => entry.id === item.id)
                          ?.afterImage ?? ''
                      }
                      onChange={(val) =>
                        updateContent((p) => ({
                          ...p,
                          redesignShowcase: {
                            ...p.redesignShowcase,
                            items: p.redesignShowcase.items.map((entry) =>
                              entry.id === item.id ? { ...entry, afterImage: val } : entry
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {editorTab === 'process' && (
            <div className="space-y-5">
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Process Steps ({content.process.steps.length})
                  </h3>
                  <AddCardButton
                    label="Add step"
                    onClick={() =>
                      updateContent((p) => {
                        const step: ProcessStep = {
                          id: createCardId('process-step'),
                          number: String(p.process.steps.length + 1).padStart(2, '0'),
                          title: 'New process step',
                          description: '',
                        };
                        return {
                          ...p,
                          process: { ...p.process, steps: [...p.process.steps, step] },
                        };
                      })
                    }
                  />
                </div>
                {content.process.steps.map((step) => (
                  <div key={step.id} className="space-y-2 rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label="Process step number"
                        value={step.number}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            process: {
                              ...p.process,
                              steps: p.process.steps.map((item) =>
                                item.id === step.id ? { ...item, number: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="w-20 rounded-md border border-slate-300 px-3 py-1.5 text-sm text-[#0F172A]"
                      />
                      <input
                        type="text"
                        aria-label="Process step title"
                        value={step.title}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            process: {
                              ...p.process,
                              steps: p.process.steps.map((item) =>
                                item.id === step.id ? { ...item, title: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-[#0F172A]"
                      />
                      <DeleteCardButton
                        label={step.title || 'process step'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            process: {
                              ...p.process,
                              steps: p.process.steps.filter((item) => item.id !== step.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label="Process step description"
                      value={step.description}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          process: {
                            ...p.process,
                            steps: p.process.steps.map((item) =>
                              item.id === step.id ? { ...item, description: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                  </div>
                ))}
              </section>

              <section className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    FAQs ({content.faqs.items.length})
                  </h3>
                  <AddCardButton
                    label="Add FAQ"
                    onClick={() =>
                      updateContent((p) => {
                        const faq: FaqItem = {
                          id: createCardId('faq'),
                          question: 'New question',
                          answer: '',
                        };
                        return {
                          ...p,
                          faqs: { ...p.faqs, items: [...p.faqs.items, faq] },
                        };
                      })
                    }
                  />
                </div>

                {content.faqs.items.map((faq) => (
                  <div key={faq.id} className="space-y-2 rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label="FAQ question"
                        value={faq.question}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            faqs: {
                              ...p.faqs,
                              items: p.faqs.items.map((item) =>
                                item.id === faq.id ? { ...item, question: e.target.value } : item
                              ),
                            },
                          }))
                        }
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-[#0F172A]"
                      />
                      <DeleteCardButton
                        label={faq.question || 'FAQ'}
                        onDelete={() =>
                          updateContent((p) => ({
                            ...p,
                            faqs: {
                              ...p.faqs,
                              items: p.faqs.items.filter((item) => item.id !== faq.id),
                            },
                          }))
                        }
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label="FAQ answer"
                      value={faq.answer}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          faqs: {
                            ...p.faqs,
                            items: p.faqs.items.map((item) =>
                              item.id === faq.id ? { ...item, answer: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-[#0F172A]"
                    />
                  </div>
                ))}
              </section>
            </div>
          )}

          {editorTab === 'export' && (
            <div className="space-y-5">
              <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-4 space-y-3">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Export Site Configuration
                </h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Download a JSON backup of all your custom text and uploaded images so you can move
                  them between devices or hand them off for deployment.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#011962] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download esites-co-uk-content.json
                </button>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Import Configuration JSON
                </h3>
                <textarea
                  rows={4}
                  value={jsonImportText}
                  onChange={(e) => setJsonImportText(e.target.value)}
                  placeholder="Paste exported JSON here..."
                  className="w-full rounded-md border border-slate-300 p-2.5 font-mono text-xs text-[#0F172A]"
                />
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const res = importContentJson(jsonImportText);
                      setImportFeedback(
                        res.ok ? 'Configuration restored successfully.' : res.error ?? 'Import failed.'
                      );
                    }}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    Import JSON
                  </button>
                  {importFeedback && <span className="text-xs text-[#011962]">{importFeedback}</span>}
                </div>
              </div>

              <div className="rounded-lg border border-red-200 bg-red-50/50 p-4 space-y-2">
                <h3 className="font-display text-base font-bold text-red-900">
                  Reset All Text &amp; Images
                </h3>
                <p className="text-xs text-red-800">
                  Restore the default esites.co.uk copy and generated studio imagery.
                </p>
                <button
                  type="button"
                  onClick={resetAllContent}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restore defaults
                </button>
              </div>
            </div>
          )}

          {editorTab === 'adminRequests' && isOwner && <AdminRequestsPanel />}
        </div>
      </div>
    </div>
  );
}
