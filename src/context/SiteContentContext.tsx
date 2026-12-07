import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import type { SiteContent } from '../types/siteContent';

const STORAGE_KEY = 'esites_co_uk_cms_v1';

interface SiteContentContextValue {
  content: SiteContent;
  editMode: boolean;
  setEditMode: (active: boolean) => void;
  editorOpen: boolean;
  setEditorOpen: (open: boolean) => void;
  editorTab: EditorTab;
  setEditorTab: (tab: EditorTab) => void;
  storageWarning: string | null;
  clearStorageWarning: () => void;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  resetAllContent: () => void;
  importContentJson: (rawJson: string) => { ok: boolean; error?: string };
}

export type EditorTab = 'brand' | 'services' | 'ai' | 'work' | 'process' | 'export';

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function mergeWithDefaults(parsed: Partial<SiteContent>): SiteContent {
  return {
    ...DEFAULT_SITE_CONTENT,
    ...parsed,
    brand: { ...DEFAULT_SITE_CONTENT.brand, ...(parsed.brand ?? {}) },
    essentials: { ...DEFAULT_SITE_CONTENT.essentials, ...(parsed.essentials ?? {}) },
    services: { ...DEFAULT_SITE_CONTENT.services, ...(parsed.services ?? {}) },
    aiSection: { ...DEFAULT_SITE_CONTENT.aiSection, ...(parsed.aiSection ?? {}) },
    work: { ...DEFAULT_SITE_CONTENT.work, ...(parsed.work ?? {}) },
    redesignShowcase: {
      ...DEFAULT_SITE_CONTENT.redesignShowcase,
      ...(parsed.redesignShowcase ?? {}),
    },
    process: { ...DEFAULT_SITE_CONTENT.process, ...(parsed.process ?? {}) },
    faqs: { ...DEFAULT_SITE_CONTENT.faqs, ...(parsed.faqs ?? {}) },
    contact: { ...DEFAULT_SITE_CONTENT.contact, ...(parsed.contact ?? {}) },
  };
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_SITE_CONTENT;
      return mergeWithDefaults(JSON.parse(saved) as Partial<SiteContent>);
    } catch {
      return DEFAULT_SITE_CONTENT;
    }
  });

  const [editMode, setEditMode] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('brand');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage limit reached after large image uploads. Export your JSON backup to keep all changes.'
      );
    }
  }, [content]);

  const updateContent = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev));
  }, []);

  const resetAllContent = useCallback(() => {
    setContent(DEFAULT_SITE_CONTENT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setStorageWarning(null);
  }, []);

  const importContentJson = useCallback((rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<SiteContent>;
      if (!parsed || typeof parsed !== 'object' || !parsed.brand) {
        return { ok: false, error: 'Invalid site configuration JSON.' };
      }
      setContent(mergeWithDefaults(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Check formatting and try again.' };
    }
  }, []);

  const clearStorageWarning = useCallback(() => setStorageWarning(null), []);

  return (
    <SiteContentContext.Provider
      value={{
        content,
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
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) throw new Error('useSiteContent must be used inside SiteContentProvider');
  return ctx;
}
