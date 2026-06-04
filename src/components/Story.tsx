/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, BookOpen, Compass, ChevronRight, X, Heart } from 'lucide-react';

export default function Story() {
  const [showFullStory, setShowFullStory] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'heritage' | 'leathers' | 'workshop'>('heritage');

  // Prevent background scroll when modal popup is open
  useEffect(() => {
    if (showFullStory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showFullStory]);

  const tabContents = {
    heritage: {
      title: 'Preserving a Fading Art',
      paragraphs: [
        'Each year, thousands of historical trades yield to automation. Palpali Shoes was established to protect the sacred methods of traditional cordwaining—building footwear by hand, stitch-by-stitch, over custom-shaped wooden lasts.',
        'We stand directly in defense of slow fashion. By supporting families of multi-generational leather artists in Kathmandu, we preserve both human heritage and produce shoes that can easily be resoled and enjoyed for over thirty years.'
      ],
      stats: [
        { label: 'Manual Steps', value: '150+' },
        { label: 'Artisans', value: '18 Active' }
      ]
    },
    leathers: {
      title: 'Our Ethical Leather Sourcing',
      paragraphs: [
        'We believe that true luxury begins at the source. We curate premium hides exclusively from ethical tanneries in Europe and local organic family farms in Nepal.',
        'Each skin is tanned utilizing zero harsh chemicals, employing chestnut extracts, mimosa, and quebracho barks. This vegetable tanning preserves the natural pores, allowing the hide to develop an outstanding, personal golden patina.'
      ],
      stats: [
        { label: 'Hide Selection', value: 'Top 5%' },
        { label: 'Tanning Time', value: '45 Days' }
      ]
    },
    workshop: {
      title: 'In the Heart of Jhamsikhel',
      paragraphs: [
        'Our atelier is a quiet, sun-drenched sanctuary. Visitors are met with the comforting aromas of organic beeswax, pure linen threads, and premium leather oil creams.',
        'With 18 active cordwainers, each shoe is owned by a single master sculptor from start to finish. We foster close apprentice training programs, ensuring this traditional, master-built culture stays alive in Nepal.'
      ],
      stats: [
        { label: 'Founded Year', value: '1988' },
        { label: 'Apprenticeships', value: '6 Active' }
      ]
    }
  };

  const activeData = tabContents[activeSubTab];

  return (
    <section id="story" className="py-24 sm:py-32 bg-app-bg px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Column (Image and Badge) */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden rounded-DEFAULT shadow-md group">
              <img
                className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform"
                alt="Artisan stitching premium full-grain leather by hand using traditional waxed thread."
                src="https://lh3.googleusercontent.com/aida/AP1WRLslAes_tET1hmVoiEO3uV8MQRJZ9mq8iKLtiJ8H0yrgeiNd05UQFElW83hQ2eSZ_ElNkLaXZ4ZvVqjF765Mr94HOL1RAnnfZRstOju0k8v3MbTlJK62IqMWMBNCOWoJuavbAKzEAIWolp_e-JSQjF4PAFKdEliRkaNY_FlkYXI9tIe3iqDAiY4mBOiiXp8gTnH5-sNtnaeZ05tZ-KrOLXY8yHURA7gmxDIy3-W7e8lJh8krCM9oKgRsvRM"
              />
            </div>
            
            {/* The 1988 established floating card */}
            <div className="absolute -bottom-6 -right-6 w-44 h-44 bg-primary-light text-app-bg p-6 flex flex-col justify-center items-center text-center shadow-2xl rounded-DEFAULT border border-brand-gold/20">
              <span className="text-brand-gold font-serif-display text-4xl leading-none font-semibold mb-1">1988</span>
              <span className="text-[#bfada0] font-sans text-[10px] tracking-widest font-bold uppercase">ESTABLISHED</span>
              <span className="text-[#a18979] font-serif-quote text-[11px] italic mt-2">Kathmandu, Nepal</span>
            </div>
          </div>

          {/* Right Column (Heritage Narrative and Tabs) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="font-sans text-xs text-secondary tracking-widest font-bold mb-4 block uppercase sm:text-sm">
                Our Heritage
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-primary font-bold tracking-tight mb-6">
                Our Craftsmanship Story
              </h2>
            </div>

            {/* Sub-tab selection menu to explore brand depth */}
            <div className="flex border-b border-surface-container-high pb-0 space-x-8">
              {(['heritage', 'leathers', 'workshop'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={`pb-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 relative focus:outline-none cursor-pointer ${
                    activeSubTab === tab ? 'text-primary' : 'text-text-variant/60 hover:text-primary'
                  }`}
                >
                  {tab === 'heritage' && 'The Legacy'}
                  {tab === 'leathers' && 'The Leather'}
                  {tab === 'workshop' && 'The Workshop'}
                  {activeSubTab === tab && (
                    <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-secondary" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content panel */}
            <div className="space-y-6 transition-all duration-300">
              <h3 className="font-serif-display text-lg text-primary font-semibold">
                {activeData.title}
              </h3>
              <div className="space-y-4 text-text-variant text-[15px] sm:text-base leading-relaxed">
                {activeData.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Unique Interactive Stats Grid */}
              <div className="grid grid-cols-2 gap-6 bg-surface-container-low p-5 rounded-DEFAULT border border-[#ebe1d5]">
                {activeData.stats.map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <span className="text-secondary font-serif-display text-2xl font-bold">{stat.value}</span>
                    <p className="text-text-variant text-xs font-semibold tracking-wider uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowFullStory(true)}
                className="inline-flex items-center gap-2 group text-primary hover:text-secondary font-bold tracking-widest text-xs uppercase focus:outline-none cursor-pointer"
              >
                Read More
                <ChevronRight size={14} className="transform group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Story Expand Modal */}
      {showFullStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setShowFullStory(false)} className="fixed inset-0 bg-primary/40 backdrop-blur-sm" />
          <div className="bg-app-bg max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10 shadow-2xl p-8 sm:p-12 border border-brand-gold/15 rounded-md relative scroll-smooth text-left">
            <button
              onClick={() => setShowFullStory(false)}
              className="absolute top-6 right-6 p-1 text-text-variant hover:text-primary text-gray-500 rounded-full hover:bg-surface-container transition-all"
            >
              <X size={20} />
            </button>

            <span className="text-xs text-secondary tracking-widest font-semibold uppercase block mb-2">Heritage Manifesto</span>
            <h3 className="font-serif-display text-2xl sm:text-3xl text-primary font-bold mb-6">Palpali Shoes Philosophy</h3>
            
            <div className="prose text-text-variant space-y-4 text-sm sm:text-base leading-relaxed">
              <p>
                Founded in Kathmandu, <strong className="text-primary font-semibold">Palpali Shoes</strong> sits at the intersection of cultural heritage preservation and contemporary, high-fashion silhouettes. Our workshop was started with a simple belief: the soul of great footwear is built by human touch, not assembly lines.
              </p>
              
              <div className="border-l-2 border-brand-gold pl-4 my-6 italic text-[#796352] font-serif-quote">
                "Our artisans do not simply make footwear. They form natural hides around physical feet blueprints to establish an extension of personal stature."
              </div>

              <h4 className="font-serif-display text-lg text-primary font-bold pt-4">Over 150 Operations</h4>
              <p>
                From clicking (cutting), skiving, stitching the upper parts, lining, hand-lasting, welting, and applying multi-layered hand-burnished cream patinas—every step takes years to perfect. Our lasts are curated in small, intentional iterations to provide balanced weight, snug insteps, and natural arch alignment.
              </p>

              <h4 className="font-serif-display text-lg text-primary font-bold pt-4">Sustainable Lifespans</h4>
              <p>
                Goodyear-welted construction is highly durable. By stitching the sole directly to a leather welt running along the shoe boundary, we ensure that you can easily resole and refresh your shoes over a lifetime. It is a slow fashion investment that resists the waste of seasonal consumption.
              </p>

              <div className="pt-6 flex justify-between items-center border-t border-surface-container-high mt-8 text-xs text-text-variant font-semibold uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Heart size={14} className="text-secondary" /> Lifetime Craft Guarantee</span>
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
