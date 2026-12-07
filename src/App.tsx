/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SiteContentProvider } from './context/SiteContentContext';
import { HeroSection } from './components/HeroSection';
import { RedesignShowcaseSection } from './components/RedesignShowcaseSection';
import { ServicesAndAiSection } from './components/ServicesAndAiSection';
import { SiteEditorDrawer } from './components/SiteEditorDrawer';
import { SiteHeader } from './components/SiteHeader';
import { WorkProcessFaqContact } from './components/WorkProcessFaqContact';

function EsitesLanding() {
  const [selectedProjectType, setSelectedProjectType] = useState('');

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

      <main id="main">
        <HeroSection onSelectProject={handleSelectProject} />
        <ServicesAndAiSection onSelectProject={handleSelectProject} />
        <RedesignShowcaseSection onSelectProject={handleSelectProject} />
        <WorkProcessFaqContact
          selectedProjectType={selectedProjectType}
          onChangeProjectType={setSelectedProjectType}
        />
      </main>

      <SiteEditorDrawer />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <EsitesLanding />
    </SiteContentProvider>
  );
}
