/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { SHOES } from '../data';
import { Shoe } from '../types';
import { 
  X, 
  Sparkles, 
  Ruler, 
  ShieldCheck, 
  Check, 
  Search, 
  SlidersHorizontal, 
  ArrowLeft,
  ChevronDown,
  Info
} from 'lucide-react';

interface CollectionsPageProps {
  onBackToHome: () => void;
  onSelectProductForInquiry: (shoe: Shoe, selectedColor: string, selectedSize: number) => void;
}

export default function CollectionsPage({ onBackToHome, onSelectProductForInquiry }: CollectionsPageProps) {
  const [selectedShoe, setSelectedShoe] = useState<Shoe | null>(null);
  const [activeColor, setActiveColor] = useState<string>('');
  const [activeSize, setActiveSize] = useState<number>(41);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [adoptedFeedback, setAdoptedFeedback] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // Load more pagination state
  const [visibleLimit, setVisibleLimit] = useState(8);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Reset pagination limit on filter/search adjustment
  useEffect(() => {
    setVisibleLimit(8);
  }, [searchQuery, selectedCategory, sortOrder]);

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

  // Human-parse numeric price for sorting
  const parsePrice = (priceStr: string): number => {
    if (priceStr === 'Upon Request') return 99999;
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
  };

  // Filter and Sort implementation
  const filteredAndSortedShoes = useMemo(() => {
    let result = [...SHOES];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(shoe => 
        shoe.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(shoe => 
        shoe.name.toLowerCase().includes(query) ||
        shoe.description.toLowerCase().includes(query) ||
        shoe.category.toLowerCase().includes(query) ||
        shoe.specs.leather.toLowerCase().includes(query)
      );
    }

    // Sort order
    if (sortOrder === 'price-asc') {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortOrder === 'price-desc') {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    return result;
  }, [selectedCategory, searchQuery, sortOrder]);

  return (
    <>
      <main className="min-h-screen bg-app-bg pt-28 pb-24 px-6 md:px-12 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation / Header back links */}
        <div className="flex flex-wrap items-center justify-between mb-10 gap-4 border-b border-surface-container-high pb-6">
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 group text-primary hover:text-secondary font-bold tracking-widest text-xs uppercase focus:outline-none cursor-pointer"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1.5 transition-transform" />
            <span>Back to Showcase</span>
          </button>
          
          <div className="flex items-center space-x-2 text-[10px] tracking-widest text-text-variant font-semibold uppercase">
            <span>SHOWROOM</span>
            <span className="text-brand-gold">•</span>
            <span>BOUTIQUE BROWSER</span>
            <span className="text-brand-gold">•</span>
            <span className="text-secondary">{filteredAndSortedShoes.length} models found</span>
          </div>
        </div>

        {/* Catalog Banner title */}
        <div className="text-left mb-12">
          <span className="font-sans text-xs text-secondary tracking-[0.2em] font-bold uppercase block mb-2 sm:text-sm">
            Exclusively Handcrafted
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-primary font-bold tracking-tight">
            The Full Collections
          </h1>
          <p className="text-text-variant text-sm sm:text-base leading-relaxed max-w-2xl mt-4">
            Browse our complete roster of formal oxfords, refined loafers, pristine celebration wholecuts, and double-welted service boots. Made with passion in our Jhamsikhel, Kathmandu workshop.
          </p>
        </div>

        {/* Filters and Search utility belt */}
        <div className="bg-surface-container p-6 rounded-DEFAULT border border-[#ebe1d5] mb-12 space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
            
            {/* Search Bar */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-variant/60" size={18} />
              <input
                type="text"
                placeholder="Search styles, leathers, specifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-app-bg border border-surface-container-highest rounded-DEFAULT py-3 pl-12 pr-4 text-sm font-sans placeholder:text-text-variant/40 focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-variant hover:text-primary"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Sort Dropdown & Action */}
            <div className="flex items-center space-x-3 w-full lg:w-auto justify-end">
              <span className="text-xs uppercase text-primary font-bold tracking-wider whitespace-nowrap">
                Sort By:
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="bg-app-bg border border-surface-container-highest py-2.5 px-4 text-xs font-sans font-semibold text-text-variant focus:outline-none rounded-sm cursor-pointer"
              >
                <option value="default">Atelier Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

          </div>

          {/* Category Pill Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-surface-container-highest">
            <span className="text-[10px] uppercase text-text-variant/70 font-bold tracking-widest mr-2">
              Categories:
            </span>
            {['All', 'Formal', 'Loafers', 'Wedding', 'Custom'].map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wider rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-app-bg'
                      : 'bg-app-bg text-text-variant border border-surface-container-highest hover:border-secondary hover:text-primary'
                  }`}
                >
                  {category === 'All' ? 'All Masterpieces' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Shoes Grid Listing */}
        {filteredAndSortedShoes.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredAndSortedShoes.slice(0, visibleLimit).map((shoe) => {
                const descriptionShort = shoe.description.length > 100 
                  ? shoe.description.substring(0, 98) + '...'
                  : shoe.description;

                return (
                  <div 
                    key={shoe.id} 
                    className="group flex flex-col justify-between h-full bg-surface-container-low p-5 rounded-DEFAULT hover:shadow-xl transition-all duration-500 border border-surface-container-high hover:border-brand-gold/25"
                  >
                    <div>
                      {/* Thumbnail */}
                      <div className="aspect-[3/4] w-full bg-surface-container-highest overflow-hidden mb-6 relative rounded-DEFAULT">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 duration-700 ease-in-out transition-transform"
                          alt={shoe.name}
                          src={shoe.image}
                          referrerPolicy="no-referrer"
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

                      {/* Meta */}
                      <h3 className="font-serif-display text-lg text-primary font-bold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                        {shoe.name}
                      </h3>
                      <p className="text-text-variant text-xs sm:text-[13px] leading-relaxed mb-4 font-sans line-clamp-3">
                        {descriptionShort}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-surface-container-highest">
                      {/* Color Swatches */}
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[10px] uppercase font-sans tracking-widest text-text-variant/70 font-bold mr-1">
                          Sartorial Tints:
                        </span>
                        {shoe.colors.map((color, idx) => (
                          <span
                            key={idx}
                            className="w-2.5 h-2.5 rounded-full border border-black/15 inline-block"
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        ))}
                      </div>

                      {/* Details button */}
                      <button
                        onClick={() => handleOpenSpecs(shoe)}
                        className="w-full font-sans text-[11px] tracking-widest font-bold py-3.5 bg-primary text-app-bg hover:bg-primary-light transition-all duration-300 uppercase rounded-sm cursor-pointer shadow-sm"
                      >
                        Configure & Inquire
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Elegant Load More Section */}
            {filteredAndSortedShoes.length > visibleLimit && (
              <div className="flex flex-col items-center justify-center mt-14 pt-8 border-t border-surface-container-high animate-fade-in">
                <button
                  onClick={() => setVisibleLimit(prev => prev + 8)}
                  className="inline-flex items-center gap-2.5 font-sans text-[11px] tracking-[0.2em] font-bold py-4 px-12 bg-primary hover:bg-primary-light text-app-bg transition-all duration-300 uppercase rounded-sm cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transform"
                >
                  <span>Load More Masterpieces</span>
                  <ChevronDown size={14} className="animate-bounce" />
                </button>
                <p className="text-text-variant text-[11px] font-sans tracking-wider mt-4 uppercase font-semibold">
                  Showing {Math.min(visibleLimit, filteredAndSortedShoes.length)} of {filteredAndSortedShoes.length} styles
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-surface-container rounded-DEFAULT border border-[#ebe1d5]">
            <span className="text-secondary text-5xl mb-4 block">🔍</span>
            <h3 className="font-serif-display text-xl text-primary font-bold mb-2">No Shoes Found</h3>
            <p className="text-text-variant text-sm max-w-sm mx-auto leading-relaxed">
              We did not find any atelier footwear matching your search terms or filters. Try adjusting your preferences.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-6 font-sans text-xs tracking-wider font-bold text-secondary hover:text-primary uppercase border-b-2 border-secondary"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </main>

    {/* Product Specification Detail Modal / Customization Drawer */}
    {selectedShoe && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div onClick={() => setSelectedShoe(null)} className="fixed inset-0 bg-primary/45 backdrop-blur-xs" />
          <div className="bg-app-bg max-w-4xl w-full max-h-[90vh] overflow-y-auto z-10 shadow-3xl p-6 sm:p-10 border border-[#e3dacd] rounded-md relative text-left grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-smooth animate-fade-in">
            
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
                  <div className="flex flex-wrap gap-2">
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
                            className="w-3.5 h-3.5 rounded-full border border-black/15 inline-block"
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
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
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
                    <td className="py-2">29.5 cm</td>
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

      {/* Embedded style tag for animations */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
