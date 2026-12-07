/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useState } from 'react';
import { ClerkProvider, SignIn, SignUp } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { shadcn } from '@clerk/themes';
import { Route, Router as WouterRouter, Switch, useLocation } from 'wouter';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { HeroSection } from './components/HeroSection';
import { RedesignShowcaseSection } from './components/RedesignShowcaseSection';
import { ServicesAndAiSection } from './components/ServicesAndAiSection';
import { SiteHeader } from './components/SiteHeader';
import { WorkProcessFaqContact } from './components/WorkProcessFaqContact';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const SiteEditorDrawer = lazy(async () => {
  const module = await import('./components/SiteEditorDrawer');
  return { default: module.SiteEditorDrawer };
});

if (!clerkPubKey) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY.');
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: 'clerk',
  options: {
    logoPlacement: 'inside' as const,
    logoLinkUrl: basePath || '/',
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: '#011962',
    colorForeground: '#0F172A',
    colorMutedForeground: '#475569',
    colorDanger: '#B91C1C',
    colorBackground: '#FFFFFF',
    colorInput: '#FFFFFF',
    colorInputForeground: '#0F172A',
    colorNeutral: '#0F172A',
    fontFamily: '"DM Sans", sans-serif',
    borderRadius: '0.75rem',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'bg-white rounded-2xl w-[440px] max-w-full overflow-hidden',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
    headerTitle: 'text-slate-900',
    headerSubtitle: 'text-slate-600',
    socialButtonsBlockButtonText: 'text-slate-800',
    formFieldLabel: 'text-slate-800',
    footerActionLink: 'text-blue-900',
    footerActionText: 'text-slate-600',
    dividerText: 'text-slate-500',
    identityPreviewEditButton: 'text-blue-900',
    formFieldSuccessText: 'text-green-800',
    alertText: 'text-red-800',
    logoBox: 'h-10',
    logoImage: 'max-h-10 w-auto',
    socialButtonsBlockButton: 'border-slate-300 bg-white',
    formButtonPrimary: '!bg-[#011962] !text-white hover:!bg-[#1E40AF]',
    formFieldInput: 'border-slate-300 bg-white text-slate-900',
    footerAction: 'text-slate-600',
    dividerLine: 'bg-slate-200',
    alert: 'border-red-200 bg-red-50',
    otpCodeFieldInput: 'border-slate-300 bg-white text-slate-900',
    formFieldRow: 'text-slate-800',
    main: 'text-slate-900',
  },
};

function EsitesLanding() {
  const [selectedProjectType, setSelectedProjectType] = useState('');
  const { storageWarning, clearStorageWarning, editorOpen } = useSiteContent();

  const handleSelectProject = (projectType: string) => {
    setSelectedProjectType(projectType);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#011962] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <SiteHeader onSelectQuote={() => handleSelectProject('New website')} />
      {storageWarning && (
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 text-sm text-amber-900 sm:px-6 lg:px-8"
          role="status"
        >
          <span>{storageWarning}</span>
          <button
            type="button"
            onClick={clearStorageWarning}
            className="shrink-0 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <main id="main">
        <HeroSection onSelectProject={handleSelectProject} />
        <ServicesAndAiSection onSelectProject={handleSelectProject} />
        <RedesignShowcaseSection onSelectProject={handleSelectProject} />
        <WorkProcessFaqContact
          selectedProjectType={selectedProjectType}
          onChangeProjectType={setSelectedProjectType}
        />
      </main>

      {editorOpen && (
        <Suspense fallback={null}>
          <SiteEditorDrawer />
        </Suspense>
      )}
    </div>
  );
}

function HomeRoute() {
  return (
    <SiteContentProvider>
      <HomeContentRoute />
    </SiteContentProvider>
  );
}

function HomeContentRoute() {
  const {
    authStatus,
    isSignedIn,
    requestAdminAccess,
    refreshAdminStatus,
    requestBusy,
    requestError,
    signOutUser,
  } = useSiteContent();

  if (!isSignedIn || authStatus === 'signed-out' || authStatus === 'owner' || authStatus === 'admin') {
    return <EsitesLanding />;
  }

  if (authStatus === 'loading') {
    return (
      <main className="flex min-h-[100dvh] items-center justify-center bg-[#F8F9FB] px-4">
        <p className="text-sm text-slate-600" role="status">
          Checking editor access…
        </p>
      </main>
    );
  }

  const isPending = authStatus === 'pending';
  const isRejected = authStatus === 'rejected';
  const hasRequestButton = authStatus === 'none' || isRejected;

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-[#F8F9FB] px-4 py-12">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <a href="/" className="inline-flex items-center gap-3" aria-label="Return to esites.co.uk">
          <img src="/logo.svg" alt="" className="h-10 w-auto" />
          <span className="font-display text-sm font-semibold text-slate-700">Site editor</span>
        </a>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-[#011962]">
          Account access
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950">
          {isPending ? 'Request pending' : isRejected ? 'Request not approved' : 'Not authorised'}
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {isPending
            ? 'Your request has been sent to the original administrator. You will be able to edit once it is approved.'
            : isRejected
              ? 'Your previous request was not approved. You can submit a new request for the original administrator to review.'
              : authStatus === 'error'
                ? 'We could not confirm your editor access. Please try again later or sign out and sign in again.'
                : 'You are signed in, but this account is not authorised to edit this site.'}
        </p>

        {requestError && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
            {requestError}
          </p>
        )}

        {hasRequestButton && (
          <button
            type="button"
            onClick={() => void requestAdminAccess()}
            disabled={requestBusy}
            className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#011962] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {requestBusy ? 'Sending request…' : isRejected ? 'Request access again' : 'Request admin access'}
          </button>
        )}

        {isPending && (
          <button
            type="button"
            onClick={() => void refreshAdminStatus()}
            className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Check request status
          </button>
        )}

        <button
          type="button"
          onClick={signOutUser}
          className={`${
            hasRequestButton || isPending ? 'ml-3' : 'mt-7'
          } inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50`}
        >
          Sign out
        </button>
      </section>
    </main>
  );
}

function SignInRoute() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#F8F9FB] px-4">
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        forceRedirectUrl={basePath || '/'}
      />
    </div>
  );
}

function SignUpRoute() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#F8F9FB] px-4">
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
        forceRedirectUrl={basePath || '/'}
      />
    </div>
  );
}

function ClerkRoutes() {
  const [, setLocation] = useLocation();
  const stripBase = (path: string) =>
    basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path;

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: 'Welcome back',
            subtitle: 'Sign in to edit the website',
          },
        },
        signUp: {
          start: {
            title: 'Create your account',
            subtitle: 'Only approved administrators can edit this website',
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <Switch>
        <Route path="/" component={HomeRoute} />
        <Route path="/sign-in/*?" component={SignInRoute} />
        <Route path="/sign-up/*?" component={SignUpRoute} />
        <Route component={HomeRoute} />
      </Switch>
    </ClerkProvider>
  );
}

export default function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkRoutes />
    </WouterRouter>
  );
}
