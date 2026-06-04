/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Users, Hammer, Shield, Sparkles } from 'lucide-react';

export default function Commitments() {
  const points = [
    {
      icon: <Star className="text-brand-gold" size={28} />,
      title: '100% Handmade',
      desc: 'From clicking to lasting, every stage is performed without automation for unmatched physical shoe longevity.'
    },
    {
      icon: <Users className="text-brand-gold" size={28} />,
      title: 'Skilled Artisans',
      desc: 'Empowering local cordwainers with sustainable livelihoods, respectful wages, and master-apprentice workshops.'
    },
    {
      icon: <Hammer className="text-brand-gold" size={28} />,
      title: 'Custom Options',
      desc: 'Tailor-made patterns allowing you to select bespoke tannery-source leathers, sole threads, and personal initial initials.'
    },
    {
      icon: <Shield className="text-brand-gold" size={28} />,
      title: 'Lifetime Support',
      desc: 'We offer complete closed-channel resoling, welting refreshes, and professional hand-burnishing services for each model.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-primary text-app-bg overflow-hidden border-b border-brand-gold/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Title block */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-sans text-xs text-brand-gold tracking-[0.3em] font-bold uppercase block">
              Commitment
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-app-bg font-bold tracking-tight">
              Why Palpali Shoes?
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold" />
            <p className="text-[#c7baa8] text-[15px] sm:text-base leading-relaxed font-sans">
              We believe in a slow fashion movement that values the hands that make the products as much as the products themselves. By focusing on tiny, high-fidelity batches, we deliver timeless masterpieces.
            </p>
          </div>

          {/* Right Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {points.map((point, idx) => (
              <div 
                key={idx} 
                className="p-8 border border-[#443022] bg-primary-light hover:border-brand-gold/40 transition-all duration-300 rounded-DEFAULT space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  {point.icon}
                </div>
                <h3 className="font-serif-display text-lg text-app-bg font-bold">
                  {point.title}
                </h3>
                <p className="text-[#bbab9a] text-xs sm:text-sm leading-relaxed font-sans">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
