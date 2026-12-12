/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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

export default function App() {
  const validPages: Page[] = ['home', 'services', 'about', 'service-areas', 'faqs', 'blog', 'contact'];

  const homeSectionHashes = ['pet-profiles', 'care-environment', 'pet-faqs', 'care-guides', 'enquiry-area'];

  // Read initial page from hash if present
  const getInitialPage = (): Page => {
    const hash = window.location.hash.replace('#', '');
    if (validPages.includes(hash as Page)) return hash as Page;
    return 'home';
  };

  const getInitialScrollId = (): string | null => {
    const hash = window.location.hash.replace('#', '');
    return homeSectionHashes.includes(hash) ? hash : null;
  };

  const [currentPage, setCurrentPage] = useState<Page>(getInitialPage);
  const [presetService, setPresetService] = useState<ServiceType>('dog-walking');
  const [presetSuburb, setPresetSuburb] = useState<string>('');
  const [blogArticleSlug, setBlogArticleSlug] = useState<string | undefined>(undefined);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(getInitialScrollId);

  // Synchronise hash with current page
  useEffect(() => {
    const pageHashes: Page[] = ['home', 'services', 'about', 'service-areas', 'faqs', 'blog', 'contact'];
    const currentHash = window.location.hash.replace('#', '');
    if (pageHashes.includes(currentPage) && !pendingScrollId && !homeSectionHashes.includes(currentHash)) {
      window.location.hash = currentPage;
    }

    // Dynamic page title for SEO & clarity
    const pageTitles: Record<Page, string> = {
      home: 'Paw Care Adelaide | Find a Pet & Local Pet Care Services',
      services: 'Pet Care Services | Dog Walking & In-Home Feeding Adelaide',
      about: 'About Paw Care Adelaide | Local Pet Sitting & Care Services',
      'service-areas': 'Adelaide Service Areas | Suburb Coverage | Paw Care Adelaide',
      faqs: 'Pet FAQs | Paw Care Adelaide',
      blog: 'Pet Care Blog & Care Guides | Paw Care Adelaide',
      contact: 'Book a Pet Care Enquiry | Paw Care Adelaide',
    };

    document.title = pageTitles[currentPage] || 'Paw Care Adelaide';
  }, [currentPage, pendingScrollId]);

  // Execute smooth scroll to a section ID after page transition
  useEffect(() => {
    if (!pendingScrollId) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(pendingScrollId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollId(null);
    }, 80);
    return () => clearTimeout(timer);
  }, [currentPage, pendingScrollId]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (validPages.includes(hash as Page)) {
        setCurrentPage(hash as Page);
      } else if (homeSectionHashes.includes(hash)) {
        setCurrentPage('home');
        setPendingScrollId(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: Page, sectionId?: string, articleSlug?: string) => {
    if (articleSlug) {
      setBlogArticleSlug(articleSlug);
    }
    setCurrentPage(page);
    if (sectionId) {
      setPendingScrollId(sectionId);
    } else {
      setPendingScrollId(null);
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
            onNavigate={(page) => handleNavigate(page)}
            presetService={presetService}
            presetSuburb={presetSuburb}
          />
        )}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
