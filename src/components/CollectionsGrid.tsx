/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SHOES } from '../data';
import { Shoe } from '../types';
import { X, Sparkles, Ruler, ShieldCheck, Heart, Info, ChevronRight, Check } from 'lucide-react';

interface CollectionsGridProps {
  onSelectProductForInquiry: (shoe: Shoe, selectedColor: string, selectedSize: number) => void;
  onEnterFullCatalog: () => void;
}

export default function CollectionsGrid({ onSelectProductForInquiry, onEnterFullCatalog }: CollectionsGridProps) {
  const [selectedShoe, setSelectedShoe] = useState<Shoe | null>(null);
  const [activeColor, setActiveColor] = useState<string>('');
  const [activeSize, setActiveSize] = useState<number>(41);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [adoptedFeedback, setAdoptedFeedback] = useState(false);

  // Prevent background scroll when modal popup is open
  useEffect(() => {
    if (selectedShoe || sizeGuideOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedShoe, sizeGuideOpen]);

  const handleOpenSpecs = (shoe: Shoe) => {
    setSelectedShoe(shoe);
    setActiveColor(shoe.colors[0]?.name || '');
    setActiveSize(shoe.sizes[2] || shoe.sizes[0]);
    setAdoptedFeedback(false);
  };

  const handleAdoptDetails = () => {
    if (!selectedShoe) return;
    onSelectProductForInquiry(selectedShoe, activeColor, activeSize);
    setAdoptedFeedback(true);
    setTimeout(() => {
      setSelectedShoe(null); // Close modal automatically
      setAdoptedFeedback(false);
    }, 1200);
  };

  return (
    <section id="collections" className="py-24 sm:py-32 bg-surface-container-low px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="font-sans text-xs text-secondary tracking-widest font-bold mb-4 block uppercase sm:text-sm">
              The Gallery
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-primary font-bold tracking-tight">
              Featured Collections
            </h2>
          </div>
          <div className="text-right">
            <span className="font-sans text-xs tracking-widest text-text-variant font-medium uppercase border-b border-primary pb-1">
              Scroll to explore
            </span>
          </div>
        </div>

        {/* Shoes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SHOES.slice(0, 4).map((shoe) => {
            const displayColorCount = shoe.colors.length;
            const descriptionShort = shoe.description.length > 90 
              ? shoe.description.substring(0, 88) + '...'
              : shoe.description;

            return (
              <div 
                key={shoe.id} 
                className="group flex flex-col justify-between h-full bg-app-bg p-4 rounded-DEFAULT hover:shadow-xl transition-all duration-500 border border-surface-container hover:border-brand-gold/25"
              >
                <div>
                  {/* Shoe image container */}
                  <div className="aspect-[3/4] w-full bg-surface-container-highest overflow-hidden mb-6 relative rounded-DEFAULT">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 duration-700 ease-in-out transition-transform"
                      alt={shoe.name}
                      src={shoe.image}
                    />
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute top-4 left-4 bg-app-bg/95 border border-[#ece3d7] font-sans text-[9px] tracking-wider font-bold uppercase text-secondary px-3 py-1 shadow-xs rounded-sm">
                      {shoe.category}
                    </span>
                    {shoe.price !== 'Upon Request' && (
                      <span className="absolute bottom-4 right-4 bg-primary text-app-bg font-sans text-xs font-semibold px-3 py-1 shadow-md">
                        {shoe.price}
                      </span>
                    )}
                  </div>

                  {/* Title & info */}
                  <h3 className="font-serif-display text-lg text-primary font-bold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                    {shoe.name}
                  </h3>
                  
                  <p className="text-text-variant text-xs sm:text-[13px] leading-relaxed mb-4 font-sans line-clamp-2">
                    {descriptionShort}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Subtle color bullets */}
                  <div className="flex items-center space-x-1.5 pt-1.5">
                    <span className="text-[10px] uppercase font-sans tracking-widest text-text-variant/70 font-semibold mr-1">
                      Colors:
                    </span>
                    {shoe.colors.map((color, idx) => (
                      <span
                        key={idx}
                        className="w-2.5 h-2.5 rounded-full border border-black/10 inline-block focus:outline-none"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>

                  {/* Operational details CTA */}
                  <button
                    onClick={() => handleOpenSpecs(shoe)}
                    className="w-full font-sans text-[11px] tracking-widest font-bold py-3.5 border border-[#cdbfb1] group-hover:border-primary text-text-variant group-hover:text-app-bg group-hover:bg-primary transition-all duration-300 uppercase rounded-sm cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enter Full Catalog CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onEnterFullCatalog}
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary-light text-app-bg md:text-sm text-xs tracking-[0.2em] font-bold py-4 px-8 shadow-lg hover:shadow-2xl transition-all duration-500 uppercase rounded-DEFAULT border border-brand-gold/15 cursor-pointer"
          >
            <Sparkles size={14} className="text-brand-gold animate-pulse" />
            <span>View All Collections (8+ Unique Designs)</span>
            <ChevronRight size={14} className="text-[#bfada0]" />
          </button>
        </div>
      </div>

      {/* Product Specification Detail Modal / Customization Drawer */}
      {selectedShoe && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div onClick={() => setSelectedShoe(null)} className="fixed inset-0 bg-primary/45 backdrop-blur-xs" />
          <div className="bg-app-bg max-w-4xl w-full max-h-[90vh] overflow-y-auto z-10 shadow-3xl p-6 sm:p-10 border border-[#e3dacd] rounded-md relative text-left grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-smooth">
            
            <button
              onClick={() => setSelectedShoe(null)}
              className="absolute top-6 right-6 p-1.5 text-text-variant hover:text-primary rounded-full hover:bg-surface-container transition-all z-20"
            >
              <X size={20} />
            </button>

            {/* Left side: Image and details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[3/4] w-full bg-surface-container overflow-hidden rounded-DEFAULT border border-surface-container-high relative">
                <img
                  className="w-full h-full object-cover"
                  alt={selectedShoe.name}
                  src={selectedShoe.image}
                />
                <span className="absolute top-4 left-4 bg-primary text-app-bg font-sans text-[10px] tracking-widest font-bold px-3 py-1 uppercase rounded-sm">
                  {selectedShoe.category}
                </span>
              </div>
              
              <div className="bg-surface-container p-4 rounded-DEFAULT space-y-2 border border-surface-container-high">
                <div className="flex items-center space-x-1.5 text-secondary text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck size={14} />
                  <span>Quality Guarantee</span>
                </div>
                <p className="text-[11px] text-text-variant leading-relaxed">
                  Crafted locally in Kathmandu with closed-channel bottom welt stitching. Durable, resolable and guaranteed against craftsmanship flaws.
                </p>
              </div>
            </div>

            {/* Right side: Specs, customization options, color selection */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="font-sans text-xs text-secondary tracking-widest font-semibold uppercase block mb-1">
                    Atelier Series
                  </span>
                  <h3 className="font-serif-display text-2xl text-primary font-bold">
                    {selectedShoe.name}
                  </h3>
                  <p className="text-secondary font-serif-display text-lg font-semibold mt-1">
                    {selectedShoe.price === 'Upon Request' ? 'Bespoke Inquiry' : selectedShoe.price}
                  </p>
                </div>

                <p className="text-text-variant text-sm leading-relaxed">
                  {selectedShoe.description}
                </p>

                {/* Spec List */}
                <div className="border-t border-b border-surface-container-highest py-4 space-y-2.5">
                  <span className="text-xs uppercase text-primary font-bold tracking-wider block mb-1">
                    Aesthetic Specs:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-text-variant">
                    <div>
                      <span className="font-semibold text-primary block">LEATHER:</span>
                      <p>{selectedShoe.specs.leather}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-primary block">CONSTRUCTION:</span>
                      <p>{selectedShoe.specs.welt}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-primary block">OUTSOLE:</span>
                      <p>{selectedShoe.specs.sole}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-primary block">LAST SHAPE:</span>
                      <p>{selectedShoe.specs.lasts}</p>
                    </div>
                  </div>
                </div>

                {/* Color Picker Swatches */}
                <div>
                  <span className="text-xs uppercase text-primary font-bold tracking-wider block mb-2">
                    1. Select Outer Leather Tint:
                  </span>
                  <div className="flex space-x-3">
                    {selectedShoe.colors.map((color) => {
                      const isSelected = activeColor === color.name;
                      return (
                        <button
                          key={color.name}
                          onClick={() => setActiveColor(color.name)}
                          className={`flex items-center space-x-2 px-3.5 py-2 border rounded-DEFAULT transition-all focus:outline-none text-xs cursor-pointer ${
                            isSelected
                              ? 'border-secondary bg-secondary/5 text-primary font-semibold ring-1 ring-secondary'
                              : 'border-surface-container-highest hover:bg-surface-low text-text-variant'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Picker with Size Guide Link */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs uppercase text-primary font-bold tracking-wider">
                      2. Choose Nepal / UK Size:
                    </span>
                    <button
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1 text-[11px] text-secondary hover:text-primary font-bold uppercase tracking-wider focus:outline-none cursor-pointer"
                    >
                       <Ruler size={13} />
                      Size Advisor
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedShoe.sizes.map((sz) => {
                      const isSelected = activeSize === sz;
                      return (
                        <button
                          key={sz}
                          onClick={() => setActiveSize(sz)}
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-DEFAULT border flex items-center justify-center font-sans text-xs sm:text-sm font-semibold transition-all focus:outline-none cursor-pointer ${
                            isSelected
                              ? 'border-secondary text-primary bg-secondary-container bg-opacity-25 shadow-sm text-secondary'
                              : 'border-surface-container-highest text-gray-500 hover:border-text-variant hover:text-primary'
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Button: Feed chosen config to Inquiries panel below */}
              <div>
                <button
                  onClick={handleAdoptDetails}
                  className={`w-full py-4 px-6 rounded-DEFAULT font-sans text-xs tracking-widest font-bold transition-all uppercase flex items-center justify-center space-x-2 cursor-pointer ${
                    adoptedFeedback
                      ? 'bg-[#1e4620] text-white'
                      : 'bg-primary hover:bg-primary-light text-app-bg'
                  }`}
                >
                  {adoptedFeedback ? (
                    <>
                      <Check size={16} />
                      <span>Specifications Saved and Loaded Below!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} className="text-brand-gold" />
                      <span>Inquire About This Customized Spec</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Embedded Size Advisor Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-app-bg max-w-md w-full relative z-10 shadow-2xl p-8 border border-brand-gold/10 rounded-md text-left">
            <button
              onClick={() => setSizeGuideOpen(false)}
              className="absolute top-5 right-5 p-1 text-text-variant hover:text-primary rounded-full hover:bg-surface-container transition-all"
            >
              <X size={18} />
            </button>

            <h4 className="font-serif-display text-xl text-primary font-bold mb-4 flex items-center gap-2">
              <Ruler className="text-secondary" />
              Cordwainer Size Guide
            </h4>
            <p className="text-text-variant text-xs leading-relaxed mb-6">
              Our shoes match standard Nepalese shoe sizes (which align with UK/Indian shoe sizing). Because premium leather stretches slightly with wear, a snug instep fit on first wear is highly recommended.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-surface-container-highest text-primary">
                    <th className="py-2.5 font-bold uppercase">NEPAL/UK SIZE</th>
                    <th className="py-2.5 font-bold uppercase">EUR SIZE</th>
                    <th className="py-2.5 font-bold uppercase">US SIZE</th>
                    <th className="py-2.5 font-bold uppercase">FOOT LENGTH</th>
                  </tr>
                </thead>
                <tbody className="text-text-variant font-sans divide-y divide-surface-container-low">
                  <tr>
                    <td className="py-2">5</td>
                    <td className="py-2">38</td>
                    <td className="py-2">6.0</td>
                    <td className="py-2">24.2 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">6</td>
                    <td className="py-2">39</td>
                    <td className="py-2">7.0</td>
                    <td className="py-2">25.0 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">7</td>
                    <td className="py-2">40</td>
                    <td className="py-2">8.0</td>
                    <td className="py-2">25.4 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-primary font-semibold">8 (Standard)</td>
                    <td className="py-2">41</td>
                    <td className="py-2">9.0</td>
                    <td className="py-2">26.2 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">9</td>
                    <td className="py-2">42</td>
                    <td className="py-2">10.0</td>
                    <td className="py-2">27.0 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">10</td>
                    <td className="py-2">43</td>
                    <td className="py-2">11.0</td>
                    <td className="py-2">27.8 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">11</td>
                    <td className="py-2">44.5</td>
                    <td className="py-2">12.0</td>
                    <td className="py-2">28.6 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2">12</td>
                    <td className="py-2">46</td>
                    <td className="py-2">13.0</td>
                    <td className="py-1.5">29.5 cm</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[10px] text-text-variant/75 mt-6 italic">
              * Having doubt about sizing? Let our tailors contact you during your inquiry or provide custom size paper blueprints for drawing your feet margins.
            </p>

            <button
              onClick={() => setSizeGuideOpen(false)}
              className="w-full mt-6 bg-surface-container hover:bg-surface-container-highest text-primary font-sans text-xs tracking-wider font-bold py-3 uppercase rounded-sm"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
