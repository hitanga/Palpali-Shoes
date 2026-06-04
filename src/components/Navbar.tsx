/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, Mail, Compass } from 'lucide-react';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
  forceSolid?: boolean;
}

export default function Navbar({ onScrollToSection, activeSection, forceSolid = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Collections', sectionId: 'collections' },
    { label: 'Our Story', sectionId: 'story' },
    { label: 'Heritage', sectionId: 'heritage' },
    { label: 'Inquiry', sectionId: 'inquiry' }
  ];

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setIsOpen(false);
  };

  const isSolid = scrolled || forceSolid;

  return (
    <nav
      id="top-navbar"
      className={`fixed left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'top-0' : 'top-[37px]'
      } ${
        isSolid 
          ? 'bg-app-bg/95 backdrop-blur-md py-4 shadow-sm border-b border-surface-container-high' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('hero')}
          className={`text-left font-serif-display text-xl md:text-2xl font-semibold tracking-[0.25em] transition-all duration-300 focus:outline-none cursor-pointer ${
            isSolid 
              ? 'text-primary hover:opacity-80' 
              : 'text-app-bg hover:text-brand-gold'
          }`}
        >
          PALPALI SHOES
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                onClick={() => handleNavClick(item.sectionId)}
                className={`relative font-sans text-xs tracking-[0.12em] font-semibold uppercase hover:text-primary transition-all duration-300 py-1.5 focus:outline-none cursor-pointer ${
                  isSolid 
                    ? isActive ? 'text-primary font-bold' : 'text-text-variant hover:text-primary'
                    : isActive ? 'text-brand-gold font-bold' : 'text-app-bg/85 hover:text-app-bg'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-secondary transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => handleNavClick('inquiry')}
            className={`text-xs tracking-[0.1em] font-semibold py-3 px-6 rounded-DEFAULT transition-all duration-300 uppercase cursor-pointer ${
              isSolid 
                ? 'bg-primary hover:bg-primary-light text-app-bg hover:shadow-lg'
                : 'bg-app-bg/15 hover:bg-app-bg/25 border border-app-bg/35 text-app-bg hover:border-app-bg shadow-sm'
            }`}
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none p-1 transition-colors cursor-pointer ${
              isSolid 
                ? 'text-primary hover:text-secondary' 
                : 'text-app-bg hover:text-brand-gold'
            }`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-sm bg-app-bg shadow-2xl z-40 transform transition-transform duration-500 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between p-8 pt-24">
          <div className="space-y-6">
            <h3 className="font-serif-display text-sm tracking-widest text-[#9c8474] font-medium border-b border-surface-container-high pb-4 uppercase">
              Brand Navigator
            </h3>
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.sectionId}
                  onClick={() => handleNavClick(item.sectionId)}
                  className="text-left py-2 text-lg font-serif-display font-medium text-primary hover:text-secondary-light transition-all"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-surface-container p-4 rounded-lg space-y-3">
              <div className="flex items-center space-x-2 text-secondary text-xs font-semibold uppercase tracking-wider">
                <Compass size={14} />
                <span>Kathmandu Workshop</span>
              </div>
              <p className="text-xs text-text-variant leading-relaxed">
                Our private showroom sits in Jhamsikhel, Kathmandu. Schedule dedicated viewings for your customized fit.
              </p>
            </div>

            <button
              onClick={() => handleNavClick('inquiry')}
              className="w-full bg-primary hover:bg-primary-light text-app-bg font-sans text-xs tracking-[0.1em] font-semibold py-4 px-6 rounded-DEFAULT transition-all duration-300 text-center uppercase"
            >
              Send an Inquiry
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/30 z-30 md:hidden backdrop-blur-xs"
        />
      )}
    </nav>
  );
}
