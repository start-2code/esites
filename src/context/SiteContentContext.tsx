import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useAuth, useClerk } from '@clerk/react';
import { useLocation } from 'wouter';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import type { SiteContent } from '../types/siteContent';

export type AdminStatus =
  | 'loading'
  | 'signed-out'
  | 'owner'
  | 'admin'
  | 'none'
  | 'pending'
  | 'rejected'
  | 'error';
export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

const LEGACY_STORAGE_KEY = 'esites_co_uk_cms_v1';

interface SiteContentContextValue {
  content: SiteContent;
  contentLoaded: boolean;
  authStatus: AdminStatus;
  isSignedIn: boolean;
  saveStatus: SaveStatus;
  signOutUser: () => void;
  requestAdminAccess: () => Promise<void>;
  refreshAdminStatus: () => Promise<void>;
  requestBusy: boolean;
  requestError: string | null;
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

export type EditorTab =
  | 'brand'
  | 'services'
  | 'ai'
  | 'work'
  | 'process'
  | 'export'
  | 'adminRequests';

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
  const { isLoaded: authLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const [, setLocation] = useLocation();
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const contentRef = useRef(content);
  const legacyMigrationAttempted = useRef(false);
  contentRef.current = content;
  const [contentLoaded, setContentLoaded] = useState(false);
  const [sharedContentLoaded, setSharedContentLoaded] = useState(false);
  const [hasSavedContent, setHasSavedContent] = useState(false);
  const [contentDirty, setContentDirty] = useState(false);
  const [authStatus, setAuthStatus] = useState<AdminStatus>('loading');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [requestBusy, setRequestBusy] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [editMode, setEditModeState] = useState(false);
  const [editorOpen, setEditorOpenState] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('brand');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/site-content', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('The shared website content could not be loaded.');
        const payload = (await response.json()) as {
          content?: Partial<SiteContent>;
          hasSavedContent?: boolean;
        };
        if (!payload.content || typeof payload.content !== 'object') {
          throw new Error('The shared website returned invalid content.');
        }
        const nextContent = mergeWithDefaults(payload.content);
        contentRef.current = nextContent;
        setContent(nextContent);
        setContentDirty(false);
        setHasSavedContent(payload.hasSavedContent === true);
        setSharedContentLoaded(true);
        setStorageWarning(null);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setStorageWarning(
          error instanceof Error
            ? `${error.message} The default content is shown until the service is available.`
            : 'The shared website content could not be loaded. The default content is shown.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setContentLoaded(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!authLoaded) return;

    if (!isSignedIn) {
      setAuthStatus('signed-out');
      setEditModeState(false);
      setEditorOpenState(false);
      return;
    }

    const controller = new AbortController();
    setAuthStatus('loading');

    fetch('/api/admin/status', {
      signal: controller.signal,
      credentials: 'same-origin',
      cache: 'no-store',
    })
      .then(async (response) => {
        if (response.status === 401) {
          setAuthStatus('signed-out');
          return;
        }
        if (!response.ok) throw new Error('Could not check editor access.');
        const payload = (await response.json()) as { role?: string; verifiedEmailRequired?: boolean };
        const allowedRoles: AdminStatus[] = [
          'owner',
          'admin',
          'none',
          'pending',
          'rejected',
        ];
        if (!payload.role || !allowedRoles.includes(payload.role as AdminStatus)) {
          throw new Error('The server returned an unknown editor access state.');
        }
        setAuthStatus(payload.role as AdminStatus);
        setRequestError(
          payload.verifiedEmailRequired ? 'Verify your email before requesting editor access.' : null
        );
      })
      .catch(() => {
        if (!controller.signal.aborted) setAuthStatus('error');
      });

    return () => controller.abort();
  }, [authLoaded, isSignedIn]);

  useEffect(() => {
    if (
      (authStatus !== 'admin' && authStatus !== 'owner') ||
      !sharedContentLoaded ||
      hasSavedContent ||
      legacyMigrationAttempted.current
    ) {
      return;
    }

    legacyMigrationAttempted.current = true;
    try {
      const legacyContent = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!legacyContent) return;
      const parsed = JSON.parse(legacyContent) as Partial<SiteContent>;
      if (!parsed || typeof parsed !== 'object' || !parsed.brand) {
        setStorageWarning('Older browser-saved edits could not be imported automatically.');
        return;
      }

      const migratedContent = mergeWithDefaults(parsed);
      contentRef.current = migratedContent;
      setContent(migratedContent);
      setContentDirty(true);
      setSaveStatus('idle');
      setStorageWarning('Found earlier browser edits. Saving them to the shared website.');
    } catch {
      setStorageWarning('Older browser-saved edits could not be imported automatically.');
    }
  }, [authStatus, hasSavedContent, sharedContentLoaded]);

  useEffect(() => {
    if (authStatus !== 'admin' && authStatus !== 'owner') {
      setEditModeState(false);
      setEditorOpenState(false);
    }
  }, [authStatus]);

  const requestAdminAccess = useCallback(async () => {
    setRequestBusy(true);
    setRequestError(null);
    try {
      const response = await fetch('/api/admin-requests', {
        method: 'POST',
        credentials: 'same-origin',
      });
      const payload = (await response.json().catch(() => ({}))) as {
        role?: string;
        error?: string;
        notificationSent?: boolean;
      };
      if (payload.role === 'pending') {
        setAuthStatus('pending');
        if (payload.notificationSent === false) {
          setRequestError(
            'Your access request was saved, but the original admin could not be notified by email.',
          );
        }
        return;
      }
      if (payload.role === 'admin' || payload.role === 'owner') {
        setAuthStatus(payload.role);
        return;
      }
      if (!response.ok) {
        throw new Error(payload.error ?? 'Could not submit the access request.');
      }
      setAuthStatus('pending');
    } catch (error) {
      setRequestError(
        error instanceof Error ? error.message : 'Could not submit the access request.'
      );
    } finally {
      setRequestBusy(false);
    }
  }, []);

  const refreshAdminStatus = useCallback(async () => {
    setRequestError(null);
    setAuthStatus('loading');
    try {
      const response = await fetch('/api/admin/status', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (response.status === 401) {
        setAuthStatus('signed-out');
        return;
      }
      if (!response.ok) throw new Error('Could not check editor access.');
      const payload = (await response.json()) as { role?: string };
      const allowedRoles: AdminStatus[] = [
        'owner',
        'admin',
        'none',
        'pending',
        'rejected',
      ];
      if (!payload.role || !allowedRoles.includes(payload.role as AdminStatus)) {
        throw new Error('The server returned an unknown editor access state.');
      }
      setAuthStatus(payload.role as AdminStatus);
    } catch (error) {
      setAuthStatus('error');
      setRequestError(error instanceof Error ? error.message : 'Could not check editor access.');
    }
  }, []);

  const setEditMode = useCallback(
    (active: boolean) => {
      if (!active) {
        setEditModeState(false);
        return;
      }
      if ((authStatus === 'admin' || authStatus === 'owner') && sharedContentLoaded) {
        setEditModeState(true);
        return;
      }
      if (authStatus === 'signed-out') {
        setLocation('/sign-in');
        return;
      }
      setStorageWarning(
        authStatus === 'none' || authStatus === 'pending' || authStatus === 'rejected'
          ? 'You are not authorised to edit this site.'
          : authStatus === 'admin' || authStatus === 'owner'
            ? 'Shared website content is not loaded yet. Editing is temporarily locked.'
            : 'Editor access is still being checked. Please try again shortly.'
      );
    },
    [authStatus, setLocation, sharedContentLoaded],
  );

  const setEditorOpen = useCallback(
    (open: boolean) => {
      if (!open) {
        setEditorOpenState(false);
        return;
      }
      if ((authStatus === 'admin' || authStatus === 'owner') && sharedContentLoaded) {
        setEditorOpenState(true);
        return;
      }
      if (authStatus === 'signed-out') {
        setLocation('/sign-in');
        return;
      }
      setStorageWarning(
        authStatus === 'none' || authStatus === 'pending' || authStatus === 'rejected'
          ? 'You are not authorised to edit this site.'
          : authStatus === 'admin' || authStatus === 'owner'
            ? 'Shared website content is not loaded yet. Editing is temporarily locked.'
            : 'Editor access is still being checked. Please try again shortly.'
      );
    },
    [authStatus, setLocation, sharedContentLoaded],
  );

  const updateContent = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev));
    setContentDirty(true);
    setSaveStatus('idle');
  }, []);

  const resetAllContent = useCallback(() => {
    setContent(DEFAULT_SITE_CONTENT);
    setContentDirty(true);
    setSaveStatus('idle');
    setStorageWarning(null);
  }, []);

  const importContentJson = useCallback((rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<SiteContent>;
      if (!parsed || typeof parsed !== 'object' || !parsed.brand) {
        return { ok: false, error: 'Invalid site configuration JSON.' };
      }
      setContent(mergeWithDefaults(parsed));
      setContentDirty(true);
      setSaveStatus('idle');
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Check formatting and try again.' };
    }
  }, []);

  useEffect(() => {
    if (
      !contentLoaded ||
      !contentDirty ||
      (authStatus !== 'admin' && authStatus !== 'owner')
    ) {
      return;
    }

    const snapshot = content;
    const timer = window.setTimeout(async () => {
      setSaveStatus('saving');
      try {
        const response = await fetch('/api/site-content', {
          method: 'PUT',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: snapshot }),
        });
        if (!response.ok) {
          const payload = (await response.json().catch(() => ({}))) as { error?: string };
          throw new Error(payload.error ?? 'Could not save shared site content.');
        }
        setSaveStatus('saved');
        if (contentRef.current === snapshot) {
          setContentDirty(false);
          setHasSavedContent(true);
          setStorageWarning(null);
        }
      } catch (error) {
        setSaveStatus('error');
        setStorageWarning(
          error instanceof Error ? error.message : 'Could not save shared site content.'
        );
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [authStatus, content, contentDirty, contentLoaded]);

  const clearStorageWarning = useCallback(() => setStorageWarning(null), []);
  const handleSignOut = useCallback(() => {
    void signOut({ redirectUrl: '/' });
  }, [signOut]);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        contentLoaded,
        authStatus,
        isSignedIn: Boolean(isSignedIn),
        saveStatus,
        signOutUser: handleSignOut,
        requestAdminAccess,
        refreshAdminStatus,
        requestBusy,
        requestError,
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
