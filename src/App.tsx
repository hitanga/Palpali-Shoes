/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import CollectionsGrid from './components/CollectionsGrid';
import CollectionsPage from './components/CollectionsPage';
import ProcessTimeline from './components/ProcessTimeline';
import Commitments from './components/Commitments';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import { Shoe } from './types';
import { Sparkles, Calendar, Compass, Shield, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [viewMode, setViewMode] = useState<'home' | 'catalog'>('home');
  const [presetInquiry, setPresetInquiry] = useState<{
    shoeName: string;
    selectedColor: string;
    selectedSize: string;
  } | null>(null);

  // Smooth scroll helper with dynamic Routing
  const handleScrollToSection = (sectionId: string) => {
    if (sectionId === 'collections') {
      setViewMode('catalog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('collections');
      return;
    }

    setViewMode('home');
    setActiveSection(sectionId);
    
    // Allow state change to render home elements, then perform scroll
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  // Connect Collections selection to InquiryForm preloading and smooth scroll trigger
  const handleSelectProductForInquiry = (shoe: Shoe, selectedColor: string, selectedSize: number) => {
    setPresetInquiry({
      shoeName: shoe.name,
      selectedColor: selectedColor,
      selectedSize: selectedSize.toString()
    });
    
    // Return home and scroll down to inquiry section
    setTimeout(() => {
      handleScrollToSection('inquiry');
    }, 150);
  };

  const handleClearPreset = () => {
    setPresetInquiry(null);
  };

  // Track active section on scroll to illuminate top nav highlights (only active on home screen)
  useEffect(() => {
    if (viewMode !== 'home') {
      setActiveSection('collections');
      return;
    }

    const sections = ['hero', 'story', 'collections', 'heritage', 'inquiry'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode]);

  return (
    <div className="min-h-screen bg-app-bg text-text-main relative">
      {/* Tactile, organic paper grain layout overlay */}
      <div className="fixed inset-0 grainy-overlay z-[90] pointer-events-none" />

      {/* Top Banner indicating authentic craftsmanship */}
      <div className="bg-primary-light text-app-bg py-2 px-4 text-center text-[10px] tracking-[0.2em] font-sans font-bold uppercase relative z-[51] border-b border-brand-gold/15 flex items-center justify-center gap-1.5 shadow-sm">
        <Sparkles size={11} className="text-brand-gold" />
        <span>Atelier Showroom Walk-ins Schedulings Now Open in Jhamsikhel, Kathmandu</span>
        <ArrowUpRight size={11} className="text-brand-gold ml-1 hidden sm:inline" />
      </div>

      {/* Fixed Navigation */}
      <Navbar 
        onScrollToSection={handleScrollToSection} 
        activeSection={activeSection} 
        forceSolid={viewMode === 'catalog'}
      />

      {viewMode === 'home' ? (
        <>
          {/* Hero Section */}
          <Hero onScrollToSection={handleScrollToSection} />

          {/* Brand & History */}
          <Story />

          {/* Modular Shoe Collections and personalized customizer details */}
          <CollectionsGrid 
            onSelectProductForInquiry={handleSelectProductForInquiry} 
            onEnterFullCatalog={() => handleScrollToSection('collections')}
          />

          {/* Crafting Processes Timeline */}
          <ProcessTimeline />

          {/* Brand Commitments */}
          <Commitments />

          {/* Interactive Concierge Inquiry Desk */}
          <InquiryForm 
            presetData={presetInquiry} 
            onClearPreset={handleClearPreset} 
          />
        </>
      ) : (
        /* Dedicated full catalog browser page */
        <CollectionsPage 
          onBackToHome={() => handleScrollToSection('hero')}
          onSelectProductForInquiry={handleSelectProductForInquiry}
        />
      )}

      {/* Design-System Footer */}
      <Footer onScrollToSection={handleScrollToSection} />
    </div>
  );
}
