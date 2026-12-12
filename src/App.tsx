/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Page, ServiceType } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { FaqPage } from './pages/FaqPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: Page[] = [
  'home',
  'services',
  'about',
  'service-areas',
  'faqs',
  'blog',
  'contact',
];

const HOME_SECTION_HASHES = [
  'pet-profiles',
  'care-environment',
  'pet-faqs',
  'care-guides',
  'enquiry-area',
];

function parseHashState(rawHash: string): { page: Page; sectionId: string | null } {
  const hash = rawHash.replace(/^#/, '');
  if ((VALID_PAGES as string[]).includes(hash)) {
    return { page: hash as Page, sectionId: null };
  }
  if (HOME_SECTION_HASHES.includes(hash)) {
    return { page: 'home', sectionId: hash };
  }
  return { page: 'home', sectionId: null };
}

function buildUrlWithHash(targetHash: string): string {
  return `${window.location.pathname}${window.location.search}#${targetHash}`;
}

export default function App() {
  const initialState = parseHashState(window.location.hash);

  const [currentPage, setCurrentPage] = useState<Page>(initialState.page);
  const [presetService, setPresetService] = useState<ServiceType>('dog-walking');
  const [presetSuburb, setPresetSuburb] = useState<string>('');
  const [blogArticleSlug, setBlogArticleSlug] = useState<string | undefined>(undefined);
  const [pendingScroll, setPendingScroll] = useState<{ id: string; nonce: number } | null>(
    initialState.sectionId ? { id: initialState.sectionId, nonce: 1 } : null
  );

  const lastLocationRef = useRef<string>(
    `${window.location.pathname}${window.location.search}${window.location.hash || '#home'}`
  );

  // Ensure empty initial hash defaults to #home without pushing a duplicate history entry
  useEffect(() => {
    if (!window.location.hash || window.location.hash === '#') {
      const nextUrl = buildUrlWithHash('home');
      window.history.replaceState(null, '', nextUrl);
      lastLocationRef.current = nextUrl;
    }
  }, []);

  // Update document title for the active page
  useEffect(() => {
    const pageTitles: Record<Page, string> = {
      home: 'Paw Care Adelaide | Find a Pet & Local Pet Care Services',
      services: 'Pet Care Services | Dog Walking & In-Home Feeding Adelaide',
      about: 'About Paw Care Adelaide | Local Pet Sitting & Care Services',
      'service-areas': 'Adelaide Service Areas | Suburb Coverage | Paw Care Adelaide',
      faqs: 'Pet FAQs | Paw Care Adelaide',
      blog: 'Pet Care Blog & Care Guides | Paw Care Adelaide',
      contact: 'Try a Pet Care Enquiry | Paw Care Adelaide',
    };

    document.title = pageTitles[currentPage] || 'Paw Care Adelaide';
  }, [currentPage]);

  // Execute smooth scroll to a homepage section ID after page transition
  useEffect(() => {
    if (!pendingScroll) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(pendingScroll.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScroll(null);
    }, 80);
    return () => clearTimeout(timer);
  }, [currentPage, pendingScroll]);

  // Synchronise state when browser Back/Forward buttons or manual hash edits occur
  useEffect(() => {
    const syncFromLocation = () => {
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentUrl === lastLocationRef.current) return;
      lastLocationRef.current = currentUrl;

      const { page, sectionId } = parseHashState(window.location.hash);
      setCurrentPage(page);
      if (sectionId) {
        setPendingScroll((prev) => ({ id: sectionId, nonce: (prev?.nonce ?? 0) + 1 }));
      } else {
        setPendingScroll(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = (page: Page, sectionId?: string, articleSlug?: string) => {
    if (articleSlug) {
      setBlogArticleSlug(articleSlug);
    }

    const targetHash = page === 'home' && sectionId ? sectionId : page;
    const currentHash = window.location.hash.replace(/^#/, '');

    if (currentHash !== targetHash) {
      const nextUrl = buildUrlWithHash(targetHash);
      window.history.pushState(null, '', nextUrl);
      lastLocationRef.current = nextUrl;
    }

    setCurrentPage(page);

    if (sectionId) {
      setPendingScroll((prev) => ({ id: sectionId, nonce: (prev?.nonce ?? 0) + 1 }));
    } else {
      setPendingScroll(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: ServiceType) => {
    setPresetService(serviceId);
  };

  const handleSetSuburbPreset = (suburb: string) => {
    setPresetSuburb(suburb);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C2926]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={(page) => handleNavigate(page)}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={(page) => handleNavigate(page)} />}

        {currentPage === 'service-areas' && (
          <ServiceAreasPage
            onNavigate={(page) => handleNavigate(page)}
            onSetSuburbPreset={handleSetSuburbPreset}
          />
        )}

        {currentPage === 'faqs' && <FaqPage onNavigate={(page) => handleNavigate(page)} />}

        {currentPage === 'blog' && (
          <BlogPage
            onNavigate={handleNavigate}
            initialArticleSlug={blogArticleSlug}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            presetService={presetService}
            presetSuburb={presetSuburb}
          />
        )}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
