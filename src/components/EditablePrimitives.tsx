import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ImagePlus, Link2, Pencil, RotateCcw, Upload, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { readAndOptimizeImage } from '../utils/imageUpload';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  multiline?: boolean;
  className?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div' | 'em';
  label?: string;
}

export function EditableText({
  value,
  onChange,
  multiline = false,
  className = '',
  as: Component = 'span',
  label = 'Edit text',
}: EditableTextProps) {
  const { editMode } = useSiteContent();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  if (!editMode) {
    return <Component className={className}>{value}</Component>;
  }

  if (editing) {
    return (
      <span
        className="inline-block w-full max-w-full align-top"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onPointerCancel={(e) => e.stopPropagation()}
      >
        <span className="flex flex-col gap-2 rounded-lg border border-[#011962] bg-white p-2.5 text-left text-sm font-normal not-italic tracking-normal text-[#0F172A] shadow-sm">
          <span className="text-xs font-medium text-[#475569]">{label}</span>
          {multiline ? (
            <textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
            />
          ) : (
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onChange(draft);
                  setEditing(false);
                } else if (e.key === 'Escape') {
                  setDraft(value);
                  setEditing(false);
                }
              }}
              className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-sm text-[#0F172A] focus:border-[#011962] focus:outline-none"
            />
          )}
          <span className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(value);
                setEditing(false);
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(draft);
                setEditing(false);
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-md bg-[#011962] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Apply
            </button>
          </span>
        </span>
      </span>
    );
  }

  return (
    <Component
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setEditing(true);
      }}
      onPointerDown={(e: React.PointerEvent) => e.stopPropagation()}
      onPointerUp={(e: React.PointerEvent) => e.stopPropagation()}
      onPointerCancel={(e: React.PointerEvent) => e.stopPropagation()}
      role="button"
      tabIndex={0}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setEditing(true);
        }
      }}
      title="Click to edit text"
      className={`${className} group/edit relative cursor-pointer rounded outline-1 outline-dashed outline-[#011962]/40 transition-colors hover:bg-[#011962]/5 hover:outline-[#011962]`}
    >
      {value}
      <Pencil
        className="ml-1.5 inline-block h-3.5 w-3.5 text-[#011962] opacity-70 group-hover/edit:opacity-100"
        aria-hidden="true"
      />
    </Component>
  );
}

interface EditableMediaProps {
  src: string;
  alt: string;
  defaultSrc?: string;
  onChangeSrc: (nextSrc: string) => void;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  fallbackRender?: React.ReactNode;
}

export function EditableMedia({
  src,
  alt,
  defaultSrc,
  onChangeSrc,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  fallbackRender,
}: EditableMediaProps) {
  const { contentLoaded, editMode } = useSiteContent();
  const [imgError, setImgError] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState('');
  const activeSrcRef = useRef(src);
  const [panelOpen, setPanelOpen] = useState(false);
  const [urlInput, setUrlInput] = useState(src);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    activeSrcRef.current = src;
    setImgError(false);
    setUrlInput(src);
    setLoadedSrc((current) => (current === src ? current : ''));
  }, [src]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const optimized = await readAndOptimizeImage(file);
      onChangeSrc(optimized);
      setPanelOpen(false);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const showFallback = contentLoaded && (!src || imgError);
  const showLoadingShimmer =
    !editMode &&
    (!contentLoaded || (Boolean(src) && !imgError && loadedSrc !== src));

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      {showFallback ? (
        fallbackRender ?? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF2F7] to-[#E2E8F0] p-6 text-center">
            <ImagePlus className="mb-2 h-8 w-8 text-[#011962]/50" aria-hidden="true" />
            <p className="text-sm font-medium text-[#0F172A]">{alt}</p>
          </div>
        )
      ) : (
        <>
          {showLoadingShimmer && <div className="media-loading-shimmer absolute inset-0" aria-hidden="true" />}
          {contentLoaded && Boolean(src) && !imgError && (
            <img
              key={src}
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={() => {
                if (activeSrcRef.current === src) setLoadedSrc(src);
              }}
              onError={() => {
                if (activeSrcRef.current === src) setImgError(true);
              }}
              className={`relative z-10 h-full w-full object-cover transition-opacity duration-200 ${
                loadedSrc === src ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </>
      )}

      {editMode && (
        <div className="absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2">
          {!panelOpen ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPanelOpen(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur transition-colors hover:bg-[#011962] hover:text-white whitespace-nowrap shrink-0"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                Change image
              </button>
            </div>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-lg"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F172A]">Replace image</span>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close image editor"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#011962] px-3 py-2 text-xs font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  {uploading ? 'Optimizing...' : 'Upload file'}
                </button>

                {defaultSrc !== undefined && src !== defaultSrc && (
                  <button
                    type="button"
                    onClick={() => {
                      onChangeSrc(defaultSrc);
                      setPanelOpen(false);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <div className="relative flex-1">
                  <Link2
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Or paste image URL (https://...)"
                    className="w-full rounded-md border border-slate-300 py-2 pl-8 pr-2.5 text-xs text-[#0F172A] focus:border-[#011962] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onChangeSrc(urlInput.trim());
                    setPanelOpen(false);
                  }}
                  className="inline-flex min-h-[36px] items-center rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  Use URL
                </button>
              </div>

              {uploadError && (
                <p className="mt-2 text-xs text-red-700" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
