/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CRAFT_STEPS } from '../data';
import { CraftStep } from '../types';
import { Watch, Award, Sparkles, Sliders, ChevronDown, Check } from 'lucide-react';

export default function ProcessTimeline() {
  const [activeStepId, setActiveStepId] = useState<string>('step-1');
  const activeStep = CRAFT_STEPS.find(s => s.id === activeStepId) || CRAFT_STEPS[0];

  return (
    <section id="heritage" className="py-24 sm:py-32 bg-app-bg px-6 md:px-12 overflow-hidden border-t border-b border-surface-container">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-xl mx-auto space-y-4">
          <span className="font-sans text-xs text-secondary tracking-[0.25em] font-bold uppercase">
            The Journey
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-primary font-bold tracking-tight">
            Craftsmanship Process
          </h2>
          <p className="text-text-variant text-xs sm:text-sm leading-relaxed">
            Click on each numbered step below to unearth the heritage methods, average durations, and specialized tools chosen to engineer each shoe.
          </p>
        </div>

        {/* Timeline Header Navigation steps */}
        <div className="relative">
          {/* horizontal progress connector bar (Desktop and tablet only) */}
          <div className="absolute top-[22px] left-0 w-full h-[1.5px] bg-[#dfd6cb] hidden md:block z-0" />
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 relative z-10 mb-16">
            {CRAFT_STEPS.map((step) => {
              const isSelected = step.id === activeStepId;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepId(step.id)}
                  className="flex flex-col items-center md:items-start text-center md:text-left group focus:outline-none cursor-pointer"
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center font-sans font-semibold text-xs tracking-wider transition-all duration-500 mb-6 ${
                    isSelected 
                      ? 'bg-primary text-app-bg ring-8 ring-secondary-container ring-opacity-15 shadow-md scale-110' 
                      : 'bg-surface-container text-text-variant border border-surface-container-high hover:border-secondary hover:text-primary scale-100'
                  }`}>
                    {step.number}
                  </div>
                  
                  <h4 className={`font-serif-display text-base font-bold transition-colors ${
                    isSelected ? 'text-secondary font-semibold' : 'text-primary/75 group-hover:text-primary'
                  }`}>
                    {step.title}
                  </h4>
                  
                  <span className="font-sans text-[10px] tracking-wider text-text-variant/70 uppercase mt-1 hidden md:block">
                    {step.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Showcase Panel */}
        <div className="bg-surface-container p-6 sm:p-10 rounded-DEFAULT border border-[#ebe1d5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-500">
          
          {/* Showcase visual / specs */}
          <div className="lg:col-span-5 space-y-6">
            <span className="bg-brand-gold/20 text-tertiary font-sans text-[10px] tracking-[0.2em] font-bold px-3 py-1.5 uppercase inline-block rounded-sm">
              PHASE {activeStep.number} — {activeStep.title}
            </span>
            
            <h3 className="font-serif-display text-2xl sm:text-3xl text-primary font-bold leading-tight">
              {activeStep.subtitle}
            </h3>

            <p className="text-text-variant text-sm sm:text-[15px] leading-relaxed">
              {activeStep.description}
            </p>

            {/* Quick stats: duration, skills */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#dfd6cc]">
              <div className="flex items-center space-x-2.5">
                <Watch size={16} className="text-secondary" />
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-wide text-text-variant/60 font-semibold block">DURATION</span>
                  <p className="text-xs text-primary font-bold">{activeStep.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2.5">
                <Award size={16} className="text-secondary" />
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-wide text-text-variant/60 font-semibold block">ARTISAN ROLE</span>
                  <p className="text-xs text-primary font-bold">{activeStep.artisanSkill}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed tasks checklist */}
          <div className="lg:col-span-7 bg-app-bg p-6 sm:p-8 rounded-DEFAULT border border-surface-container-high space-y-4">
            <h4 className="font-sans text-xs font-bold tracking-widest text-primary uppercase flex items-center gap-2">
              <Sparkles size={13} className="text-brand-gold animate-pulse" />
              Workshop Actions
            </h4>
            
            <ul className="space-y-4 font-sans text-xs sm:text-sm">
              {activeStep.details.map((detail, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-text-variant">
                  <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-secondary-container bg-opacity-30 border border-secondary text-secondary flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </div>
                  <span className="leading-relaxed">{detail}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex justify-end text-[10px] font-bold tracking-widest text-[#968374] uppercase">
              Palpali Quality Standard Met
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
