/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowDown, Sparkles, Compass } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <header id="hero" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background and Ambient Layer */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover object-center scale-105 animate-[subtle-zoom_20s_ease-out_infinite]"
          alt="Handcrafted leather oxford shoes resting on a vintage workbench in a sunlit Nepalese atelier."
          src="https://lh3.googleusercontent.com/aida/AP1WRLvqvKNPQapMYBZ6jDUZJoxXjo-kFvBcE260_WNVDYAg8pwtpKY8T6SGD7V3CmPURMCvey2dInZQXr93unelx0ldtiJXsIQ0Ohzmp8CkdJqJjRl_ROasZ-N9mNbCuBx9WCx6Fa-i2bqS3EPxMY0nOmSjSJv2nTxOIXwYpjPvvBSG0btq2WCuvqRIiIocNcyNdGCr9mHXW4WCN67c7MUxE1BDL3OMQWSnP6PGpJ3F0HL6PcsIVcc_0SD8tg"
        />
        {/* Subtle, beautiful dark-gradient overlay to ensure typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent md:to-primary/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-primary/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-16">
        <div className="max-w-2xl text-app-bg">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-2 bg-brand-gold/15 border border-brand-gold/35 rounded-full px-4 py-1.5 mb-6 text-brand-gold">
            <Sparkles size={12} className="animate-pulse" />
            <span className="font-sans text-[10px] tracking-[0.25em] font-bold uppercase">
              Kathmandu Heritage
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] tracking-tight mb-6">
            Handcrafted Leather Shoes Made with Passion
          </h1>

          {/* Subheading */}
          <p className="font-serif-quote text-base sm:text-lg md:text-xl text-app-bg/85 leading-relaxed max-w-xl mb-10">
            Meticulously forged by master cordwainers in the heart of Nepal, blending centuries-old artisanal techniques with contemporary silhouettes.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onScrollToSection('collections')}
              className="bg-brand-gold hover:bg-brand-gold/90 text-primary font-sans text-xs tracking-[0.15em] font-bold px-8 py-4 uppercase transition-all duration-300 hover:shadow-xl focus:ring-2 focus:ring-brand-gold/50 cursor-pointer"
            >
              View Collection
            </button>
            <button
              onClick={() => onScrollToSection('inquiry')}
              className="border border-app-bg/35 hover:border-app-bg bg-white/5 hover:bg-white/15 text-app-bg font-sans text-xs tracking-[0.15em] font-bold px-8 py-4 uppercase transition-all duration-300 focus:ring-2 focus:ring-white/20 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Brand Tag (Quiet Luxury) */}
      <div className="absolute bottom-12 right-12 hidden lg:flex items-center space-x-4 text-app-bg/50 text-xs tracking-widest font-sans">
        <Compass size={16} className="animate-spin-slow text-[#c5b5a8]" />
        <span className="uppercase">Jhamsikhel Atelier 27.67° N</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 z-10 cursor-pointer" onClick={() => onScrollToSection('story')}>
        <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-app-bg/60">
          Discover Our Story
        </span>
        <ArrowDown size={14} className="text-app-bg/70 animate-bounce" />
      </div>

      <style>{`
        @keyframes subtle-zoom {
          0% { transform: scale(1.02) translate(0px, 0px); }
          50% { transform: scale(1.08) translate(-5px, 2px); }
          100% { transform: scale(1.02) translate(0px, 0px); }
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}
