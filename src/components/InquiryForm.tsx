/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Send, Sparkles, Check, ChevronLeft, ChevronRight, MessageSquareCode } from 'lucide-react';
import { REVIEWS } from '../data';
import { InquiryFormData } from '../types';

interface InquiryFormProps {
  presetData: {
    shoeName: string;
    selectedColor: string;
    selectedSize: string;
  } | null;
  onClearPreset: () => void;
}

export default function InquiryForm({ presetData, onClearPreset }: InquiryFormProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    shoeType: 'Formal - Suryavanshi Oxford',
    size: '8',
    leatherType: 'French Box Calfskin',
    comments: ''
  });

  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync with preset selections from CollectionsGrid
  useEffect(() => {
    if (presetData) {
      setFormData(prev => ({
        ...prev,
        shoeType: `${presetData.shoeName} (Preselected Specialty)`,
        size: presetData.selectedSize,
        leatherType: presetData.selectedColor || prev.leatherType,
        comments: `Customized setup preselected on Featured Collections: Color [${presetData.selectedColor}], Nepal/UK Size [${presetData.selectedSize}]. Please consult on final width fit.`
      }));
    }
  }, [presetData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium luxury server-handling lag
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onClearPreset(); // Reset preset cache on parent
    }, 1500);
  };

  const handleNextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[activeReviewIdx];

  return (
    <section id="inquiry" className="py-24 sm:py-32 px-6 md:px-12 bg-app-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Panel: Testimonials Slider */}
          <div className="lg:col-span-6 bg-surface-container-low p-8 sm:p-16 relative overflow-hidden rounded-md border border-[#eee5da] flex flex-col justify-between">
            {/* Elegant Quotation Mark Ornament */}
            <span className="font-serif-display text-primary/10 text-[180px] absolute -top-8 -left-2 select-none pointer-events-none leading-none">
              “
            </span>

            <div className="relative z-10 flex-1 flex flex-col justify-center py-8">
              <p className="font-serif-display text-xl sm:text-2xl italic mb-10 leading-relaxed text-primary">
                {currentReview.quote}
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-surface-dim overflow-hidden ring-2 ring-secondary/20">
                  <img
                    className="w-full h-full object-cover"
                    alt={currentReview.author}
                    src={currentReview.avatar}
                  />
                </div>
                <div>
                  <h4 className="font-serif-display text-base font-bold text-primary">
                    {currentReview.author}
                  </h4>
                  <span className="font-sans text-[10px] sm:text-xs text-text-variant tracking-widest uppercase block mt-1">
                    {currentReview.role}, {currentReview.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex justify-end gap-3 pt-4 border-t border-[#dfd6cb] relative z-10">
              <button
                onClick={handlePrevReview}
                className="p-2 border border-outline/30 rounded-full text-text-variant hover:text-primary hover:bg-surface-container transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextReview}
                className="p-2 border border-outline/30 rounded-full text-text-variant hover:text-primary hover:bg-surface-container transition-all"
                aria-label="Next review"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Panel: Premium Customizer Inquiry Form */}
          <div className="lg:col-span-6 bg-[#cca228] bg-opacity-[0.88] p-8 sm:p-12 text-primary-container rounded-md shadow-lg border border-brand-gold/20 flex flex-col justify-center">
            
            {!isSubmitted ? (
              <div className="space-y-6">
                <div>
                  <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-primary block uppercase mb-1">
                    Begin Your Journey
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl text-primary font-bold">
                    Acquire Your Masterpiece
                  </h3>
                  <p className="text-primary/80 text-xs sm:text-sm mt-2 leading-relaxed">
                    Whether you are seeking a specific catalog model or wish to discuss bespoke hand-sculpted creations, our team is here to guide you.
                  </p>
                </div>

                {/* Interactive Form */}
                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label htmlFor="fullName" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Sinclair Cooper"
                        className="bg-white/35 border-b-2 border-primary/30 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label htmlFor="email" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="concierge@example.com"
                        className="bg-white/35 border-b-2 border-primary/30 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="flex flex-col">
                      <label htmlFor="phone" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Private WhatsApp / Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+44 7911 123456"
                        className="bg-white/35 border-b-2 border-primary/30 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40"
                      />
                    </div>

                    {/* Shoe Category / Named Interest */}
                    <div className="flex flex-col">
                      <label htmlFor="shoeType" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Shoe Series of Interest
                      </label>
                      <input
                        id="shoeType"
                        type="text"
                        name="shoeType"
                        value={formData.shoeType}
                        onChange={handleInputChange}
                        placeholder="e.g. Suryavanshi Oxford"
                        className="bg-white/35 border-b-2 border-primary/30 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Size Selected */}
                    <div className="flex flex-col">
                      <label htmlFor="size" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Size desired (Nepal / UK)
                      </label>
                      <select
                        id="size"
                        name="size"
                        value={formData.size}
                        onChange={handleInputChange}
                        className="bg-white/35 border-b-2 border-primary/35 py-2 px-2.5 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors"
                      >
                        {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((s) => (
                          <option key={s} value={s.toString()}>Size {s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Leather style chosen */}
                    <div className="flex flex-col">
                      <label htmlFor="leatherType" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                        Tannery Leather / Color
                      </label>
                      <input
                        id="leatherType"
                        type="text"
                        name="leatherType"
                        value={formData.leatherType}
                        onChange={handleInputChange}
                        placeholder="e.g. Mahogany Calfskin"
                        className="bg-white/35 border-b-2 border-primary/40 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40"
                      />
                    </div>
                  </div>

                  {/* Comments / Foot profile remarks */}
                  <div className="flex flex-col">
                    <label htmlFor="comments" className="font-sans text-[10px] font-bold text-primary uppercase mb-1.5 tracking-wider">
                      Fitting Notes & Monogram requests
                    </label>
                    <textarea
                      id="comments"
                      name="comments"
                      rows={3}
                      value={formData.comments}
                      onChange={handleInputChange}
                      placeholder="Specify wider foot, high arches, or initials you seek monogrammed..."
                      className="bg-white/35 border-b-2 border-primary/30 py-2.5 px-3 font-sans text-xs focus:ring-0 focus:border-primary focus:bg-white/60 transition-colors placeholder:text-primary-container/40 resize-none"
                    />
                  </div>

                  {presetData && (
                    <div className="text-[10px] text-[#2c4c1a] font-bold flex items-center gap-1 bg-white/50 p-2 rounded-sm border border-[#3e6827]">
                      <Sparkles size={11} />
                      <span>Custom specs auto-filled from Collections selection. Change them if needed!</span>
                    </div>
                  )}

                  {/* Direct details from design mockup particulars */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-xs text-primary pt-3 border-t border-primary/20 space-y-3 sm:space-y-0">
                    <div className="space-y-1 text-[11px] font-semibold text-[#3b2416]">
                      <div className="flex items-center gap-1.5">
                        <Mail size={13} />
                        <span>concierge@palpalishoes.com</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} />
                        <span>Jhamsikhel, Kathmandu, Nepal</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-primary hover:bg-primary-light text-app-bg font-sans text-xs tracking-[0.1em] font-semibold py-4 px-6 rounded-DEFAULT transition-all duration-300 w-full sm:w-auto uppercase flex items-center justify-center space-x-2 shadow-md cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING...</span>
                      ) : (
                        <>
                          <Send size={13} />
                          <span>SEND AN INQUIRY</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* High loyalty luxury success page state */
              <div className="text-center py-10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-primary text-brand-gold flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <Check size={32} />
                </div>
                
                <div className="space-y-3">
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary font-bold">
                    Transmission Authenticated
                  </span>
                  <h3 className="font-serif-display text-2xl text-primary font-semibold">
                    The Atelier Welcomes You
                  </h3>
                  <p className="text-[#3a2012] font-serif-quote text-[15px] italic leading-relaxed max-w-sm mx-auto">
                    Your customized specifications list has been handed over to our master cordwainers in Jhamsikhel.
                  </p>
                </div>

                <div className="bg-white/40 p-5 rounded-DEFAULT border border-primary/10 max-w-sm mx-auto text-xs text-primary-container leading-relaxed">
                  A designated private shoe concierge will compile size templates and contact you via <strong className="text-primary font-bold">{formData.email}</strong> or phone within 12-24 hours.
                </div>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="font-sans text-[11px] font-bold text-primary hover:text-white uppercase tracking-widest border-b-2 border-primary focus:outline-none cursor-pointer"
                >
                  Configure Another Consultation
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
