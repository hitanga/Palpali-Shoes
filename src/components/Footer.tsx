/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Check, ChevronUp } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-surface-container-highest dark:bg-surface-container w-full py-20 border-t border-[#dfd2c4]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand & Narrative */}
          <div className="md:col-span-5 space-y-6">
            <h3 
              onClick={() => onScrollToSection('hero')}
              className="font-serif-display text-2xl tracking-[0.25em] text-primary font-bold cursor-pointer hover:opacity-80 transition-opacity"
            >
              PALPALI SHOES
            </h3>
            
            <p className="font-sans text-sm text-text-variant max-w-sm leading-relaxed">
              Handcrafted in Kathmandu. Dedicated to the preservation of heritage craftsmanship and the structural evolution of luxury footwear.
            </p>

            <div className="flex gap-6 pt-2 text-xs font-bold tracking-widest font-sans">
              <a href="#" className="text-text-variant hover:text-secondary hover:underline transition-all">INSTAGRAM</a>
              <a href="#" className="text-text-variant hover:text-secondary hover:underline transition-all">PINTEREST</a>
              <a href="#" className="text-text-variant hover:text-secondary hover:underline transition-all">JOURNAL</a>
            </div>
          </div>

          {/* Heritage Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="font-sans text-[11px] text-primary tracking-[0.15em] font-bold uppercase">
              Heritage
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-text-variant">
              <li>
                <button onClick={() => onScrollToSection('story')} className="hover:text-primary transition-colors text-left focus:outline-none hover:translate-x-1 duration-300">
                  The Workshop
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('story')} className="hover:text-primary transition-colors text-left focus:outline-none hover:translate-x-1 duration-300">
                  Leather Sourcing
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('collections')} className="hover:text-primary transition-colors text-left focus:outline-none hover:translate-x-1 duration-300">
                  The Lasts
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="font-sans text-[11px] text-primary tracking-[0.15em] font-bold uppercase">
              Support
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-text-variant">
              <li>
                <button onClick={() => onScrollToSection('inquiry')} className="hover:text-primary transition-colors text-left focus:outline-none hover:translate-x-1 duration-300">
                  Custom Inquiries
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('collections')} className="hover:text-primary transition-colors text-left focus:outline-none hover:translate-x-1 duration-300">
                  Size Guide
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-left block hover:translate-x-1 duration-300">
                  Care Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-sans text-[11px] text-primary tracking-[0.15em] font-bold uppercase">
              Newsletter
            </h5>
            <p className="font-sans text-xs text-text-variant leading-relaxed">
              Receive exclusive updates on our limited releases and workshop openings.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative pt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-outline/40 py-3 font-sans text-xs focus:border-primary focus:ring-0 transition-colors uppercase outline-none focus:outline-none"
              />
              <button 
                type="submit" 
                className="absolute right-0 bottom-3 text-primary hover:text-secondary hover:translate-x-1.5 transition-all p-1"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>

            {subscribed && (
              <div className="text-[10px] text-[#2c4c1a] font-semibold flex items-center gap-1.5 bg-[#d4edda] py-2 px-3 rounded-sm border border-[#c3e6cb] animate-fade-in">
                <Check size={12} />
                <span>Subscribed successfully.</span>
              </div>
            )}
          </div>

        </div>

        {/* Back to top, credits, and copyright */}
        <div className="mt-16 pt-8 border-t border-outline/10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="font-sans text-[10px] text-text-variant/60 uppercase tracking-widest text-center sm:text-left">
            © 2024 PALPALI SHOES. HANDCRAFTED IN NEPAL.
          </p>
          
          <div className="flex gap-8 text-[10px] font-semibold tracking-widest uppercase font-sans">
            <a href="#" className="text-text-variant/60 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-text-variant/60 hover:text-primary transition-colors">Terms of Service</a>
            
            <button
              onClick={() => onScrollToSection('hero')}
              className="text-secondary hover:text-primary transition-colors flex items-center gap-1 ml-4"
              aria-label="Scroll to top"
            >
              <ChevronUp size={13} />
              <span>TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
