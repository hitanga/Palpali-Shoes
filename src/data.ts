/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shoe, CraftStep, Review } from './types';

export const SHOES: Shoe[] = [
  {
    id: 'formal-oxford',
    name: 'Suryavanshi Oxford Brogue',
    price: '$650',
    category: 'Formal',
    description: 'An immaculate wingtip Oxford featuring intricate, hand-punched brogue details. Sourced with full-grain French calfskin leather and structured around custom hand-carved wooden lasts.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsHJ0VOK_BPO9HMmVS_C5e1rsRSYssAlYuTlgqXnnojcWdKj2iRdpxnIa5mo7QDitdCLquDxbGw84qBzLo2HaCwfBBJzDIyYPuDJ3sidEAcPgAn8sUyE3MQkkPf1M6I6ALj1NDDi4HO0BRAE8-4BiDY6qgq7xCBz2Yf9557mddy_XUwQvXeFsPPmEAG9rfwrlvgEuIU-Li4PH8RI3vJOk_g_C0SS2pcJyXChC1EWaVhJipQn5FX1Vnkudg',
    specs: {
      leather: 'French Box Calfskin (Maison d\'Annonay)',
      welt: 'Hand-stitched Goodyear Welt',
      sole: 'Closed-channel Oak Bark Tanned Leather Sole',
      lining: 'Full-grain Italian Kid leather lining for unmatched breathability',
      lasts: 'Exclusive Suryavanshi Last (Elegant almond toe shape)'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Dark Mahogany', hex: '#231005' },
      { name: 'Oxblood Red', hex: '#4f1111' },
      { name: 'Classic Antique Brown', hex: '#693c11' }
    ]
  },
  {
    id: 'penny-loafer',
    name: 'Basantapur Penny Loafer',
    price: '$580',
    category: 'Loafers',
    description: 'The relaxed embodiment of quiet luxury. Designed with hand-burnished tan leather, this penny loafer delivers immediate comfort through seamless master stitching of the apron.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuNTzAMLSCnVwM-QUmLpJkod1IxJoavr9L4fNOIPI-yL_GfEU_fFgZ0oWEg-SjYfiJoAPI-cmPUKTc488eR_ulorLfL-nsuJYC2vqC6pFFj6hJmHTpGc2muOIXVHTsVYGAe76iUDzQH-ZqyXSWw5IkI_UkKlbvfklw_NGbQC7WHQszdz22nbSyay9PvLSWTVPOkdBAA29f-h1j6OG2HlrloEObxEClJfRzZSQEkYqTI47bmuOszu44AXbM',
    specs: {
      leather: 'Italian Suede & Hand-burnished Calfskin',
      welt: 'Flexible Blake Stitch Construction',
      sole: 'Single Leather Sole with Rubber Traction Insert',
      lining: 'Unlined glove-feel leather for second-skin comfort',
      lasts: 'Basantapur Rounded Last (Generous fit, soft toe)'
    },
    sizes: [5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: 'Burnished Amber Tan', hex: '#855326' },
      { name: 'Espresso Suede', hex: '#3b2416' },
      { name: 'Midnight Navy', hex: '#111827' }
    ]
  },
  {
    id: 'wedding-wholecut',
    name: 'Durbar Wholecut Dress Oxford',
    price: '$720',
    category: 'Wedding',
    description: 'A monument of technical precision. Cleanly carved from a single piece of flawless black patent leather. There are no seams, creating a continuous silhouette for high celebrations.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLt6HszfR7LpgvqNPpqTS01LpXM2QzTSArPR8RhHfHtvkODfKWruJqWwafQs5Aifp8Rprxv2GKFQt9qAhS9UynEsevSgzl70IvvFEjHdih02dwayMwA7csTQLQVU-R02lkp7l1zCTSZ-1WoS_9nNdjMq4bJnZafJKPA_5vvp6r9cAiU2W1Mtdrj7pEEybhqNj3VwD68mMTqHr-cO3YTWojuoOUpfkNEa8_hD0a1X3uWHV-vq_hmanuOls3Q',
    specs: {
      leather: 'Flawless Imperial Patent Leather or Museum Calf',
      welt: 'Hand-sewn Goodyear Welt with Beveled Waist',
      sole: 'Double Oak-Bark Tanned Leather Sole',
      lining: 'Signature Emerald Silk Sateen & Kid Leather',
      lasts: 'Durbar Chiseled Last (Aggressive, sleek presentation)'
    },
    sizes: [6, 7, 8, 9, 10, 11],
    colors: [
      { name: 'Mirror-Polished Black', hex: '#111111' },
      { name: 'Deep Royal Burgundy', hex: '#3b1219' }
    ]
  },
  {
    id: 'lalitpur-monk',
    name: 'Lalitpur Double Monk Strap',
    price: '$640',
    category: 'Formal',
    description: 'An elegant, dual-strap monk shoe with custom copper buckles. Features masterfully hand-beveled waists and hand-finished sole edge burnishing for a pristine, authoritative profile.',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'French Gold Box Calfskin (Tanneries d\'Annonay)',
      welt: 'Hand-sewn Goodyear Welt with Chiseled Waist',
      sole: 'Oak Bark Tanned Leather Sole (Hand-Painted Custom Fiddleback)',
      lining: 'Ultra-supple cream glove-grade Cowhide',
      lasts: 'Lalitpur Soft Chisel Last (Sleek contemporary look)'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Chestnut Brown', hex: '#5c3116' },
      { name: 'Charcoal Black', hex: '#1c1c1c' }
    ]
  },
  {
    id: 'phewa-chelsea',
    name: 'Phewa Suede Chelsea Boot',
    price: '$595',
    category: 'Loafers',
    description: 'Expertly fashioned wholecut Chelsea boot displaying continuous lines of Italian waterproof suede. Outfitted with heavy-duty elastic webbing and custom dual gross-grain pulling tags.',
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Premium Waterproof Suede (Tannery Sciarada)',
      welt: '360° Blake Rapid Stitch Construction',
      sole: 'Relatively Slim Vibram City-Rubber Traction Sole',
      lining: 'Fully lined with breathable Italian Kidskin',
      lasts: 'Phewa Rounded Boot Last (Form-fitting ankle support)'
    },
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Espresso brown', hex: '#422817' },
      { name: 'Warm Taupe', hex: '#8a7b6e' }
    ]
  },
  {
    id: 'annapurna-derby',
    name: 'Annapurna Outdoor Field Boot',
    price: '$680',
    category: 'Custom',
    description: 'A rugged mountain-inspired service derby boot made to withstand elements. Boasts water-repellent grain-leather and traditional Norwegian reverse welt sewing for complete storm-proofing.',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Alpine Waxed Pebbled Grain Leather',
      welt: 'Authentic Norwegian Storm-Welt Stitch',
      sole: 'Thick Lugged Vibram Commando Outsole',
      lining: 'Odor-control calf leather with light shearling options',
      lasts: 'Annapurna Wide-Toe Heavy Utility Last'
    },
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: 'Rustic Mahogany', hex: '#2f190e' },
      { name: 'Deep Forest Green', hex: '#1a2b1f' }
    ]
  },
  {
    id: 'bhadgaon-derby',
    name: 'Bhadgaon Cap-Toe Derby',
    price: '$610',
    category: 'Formal',
    description: 'A pure minimalist plain-toe model presenting vintage five-eyelet lacing. Features delicate hand-skived facings and a subtle hand-burnished glow that reflects classic heritage.',
    image: 'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Italian Museum Calf Skin (Ilcea Tannery)',
      welt: 'Traditional Goodyear Welted Construction',
      sole: 'Closed-channel Oak Bark Leather Sole with brass brass pegs',
      lining: 'Vegetable-tanned anti-microbial sheepskin',
      lasts: 'Bhadgaon Classic Heritage Rounded Last'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Museum Dark Brown', hex: '#301d12' },
      { name: 'Glacé Obsidian Black', hex: '#0f0f0f' }
    ]
  },
  {
    id: 'thamel-oxford',
    name: 'Thamel Brogued Oxford',
    price: '$620',
    category: 'Formal',
    description: 'A stunning semi-brogue Oxford featuring intricate perforations along the captoe. Hand-lasted in rich chestnut burnished calfskin for a timeless aesthetic.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Chestnut Burnished Boxcalf',
      welt: 'Hand-sewn Goodyear Welt',
      sole: 'Single Leather Sole with custom brass taps',
      lining: 'Suede heel grip & Italian glove leather lining',
      lasts: 'Almond-toe Sleek Last'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Chestnut Burnished', hex: '#633517' },
      { name: 'Sartorial Navy', hex: '#1e293b' }
    ]
  },
  {
    id: 'namche-boot',
    name: 'Namche Suede Chukka',
    price: '$560',
    category: 'Loafers',
    description: 'The quintessential casual boot. Fabricated in premium dark brown Italian suede with a flexible crepe-mimic natural sole for supreme daily cushion.',
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Premium Repello Suede (Maison d\'Annonay)',
      welt: 'Blake Stitch Construction',
      sole: 'Flexible Rubber Crepe-like Sole',
      lining: 'Fully lined with glove-soft baby calfskin',
      lasts: 'Relaxed Chukka Last (Generous toe room)'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Chocolate Suede', hex: '#3b2314' },
      { name: 'Sandy Taupe', hex: '#a38f7d' }
    ]
  },
  {
    id: 'kumari-bridal',
    name: 'Kumari Velvet Slipper',
    price: '$490',
    category: 'Wedding',
    description: 'Designed for grandeur. Rich crimson velvet embroidered with delicate gold silk threads. Outfitted with plush padded silk insoles for celebratory elegance.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Royal Crimson Cotton Velvet',
      welt: 'Cemented Turnshoe Construction',
      sole: 'Soft Buffed Suede-Leather Bottom',
      lining: 'Quilted Emerald Satin with dual-layer memory foam cushioning',
      lasts: 'Elegance Slipper Last'
    },
    sizes: [4, 5, 6, 7, 8, 9, 10],
    colors: [
      { name: 'Royal Crimson Velvet', hex: '#77151e' },
      { name: 'Midnight Charcoal Velvet', hex: '#171717' }
    ]
  },
  {
    id: 'gorkha-derby',
    name: 'Gorkha Waxed Country Derby',
    price: '$660',
    category: 'Formal',
    description: 'A high-durability classic. Constructed with waxed pebble-grain French hide and a robust storm-welted double leather mid-sole for maximum resilience in all weather conditions.',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Waxed Pebble-Grain French calf',
      welt: 'Norwegian Storm Welted',
      sole: 'Double Oak-Bark Tanned Leather with rubber studs',
      lining: 'Heavy-duty water-resistant cowhide',
      lasts: 'Gorkha High-Arch Safety Last'
    },
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Weathered Oak', hex: '#442b1b' },
      { name: 'Ebony Grain', hex: '#111111' }
    ]
  },
  {
    id: 'pokhara-loafer',
    name: 'Pokhara Tassel Loafer',
    price: '$590',
    category: 'Loafers',
    description: 'An outstanding elegant silhouette featuring elegant handcrafted tassels. Hand-skived using ultra-soft mahogany calf leather for a plush glovelike feel and supreme ventilation.',
    image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Ultra-supple Italian Box calf',
      welt: 'Super-flex Blake Stitching',
      sole: 'Single Flexible Dainite Rubber-Leather Hybrid Sole',
      lining: 'Unlined forefoot with padded glove-leather seat',
      lasts: 'Pokhara Slipping-Prevention Loafer Last'
    },
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Sartorial Mahogany', hex: '#471f11' },
      { name: 'Glazed Black', hex: '#0a0a0a' }
    ]
  },
  {
    id: 'patan-oxford',
    name: 'Patan Seamless Wholecut',
    price: '$740',
    category: 'Wedding',
    description: 'A masterpiece crafted from a singular selection of rare museum calfskin. Pure seamless integrity styled with hand-painted beveled waist and Fiddleback soles.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Singular Grade-A French Boxcalf',
      welt: 'Hand-sewn Goodyear (Seamless)',
      sole: 'Fiddleback Hand-Painted Oak Bark Sole',
      lining: 'Premium Full-Grain Lambskin lining',
      lasts: 'Chiseled Patan Royal Last'
    },
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Museum Amber Smoke', hex: '#522e15' },
      { name: 'Nightfall Black', hex: '#0d0d0d' }
    ]
  },
  {
    id: 'mustang-boot',
    name: 'Mustang Roughout Field Boot',
    price: '$690',
    category: 'Custom',
    description: 'A rugged yet refined field model crafted in roughout desert leather. Built upon heavy Goodyear welt with durable Dainite studded rubber outsoles.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Roughout Horween Desert Hide',
      welt: '360° Goodyear Storm Welt',
      sole: 'Dainite Studded Rubber-Lug Sole',
      lining: 'Premium natural calfskin back-quarter lining',
      lasts: 'Military Mustang Last'
    },
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: 'Desert Tan Sand', hex: '#b3916b' },
      { name: 'Iron Charcoal Suede', hex: '#1f2022' }
    ]
  },
  {
    id: 'boudha-loafer',
    name: 'Vajra Belgian Loafer',
    price: '$570',
    category: 'Loafers',
    description: 'A striking minimal loafer with small hand-placed brass accents. Created with glove-soft black Nappa leather, perfect for breezy warm-weather soirées.',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=600',
    specs: {
      leather: 'Pure Nappa glove-skin',
      welt: 'Flexible Turnshoe stitching',
      sole: 'Slim Dress Single Leather Sole',
      lining: 'Silky unlined side panels with calf leather inserts',
      lasts: 'Belgian Round-toe Slip-on Last'
    },
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Obsidian Nappa', hex: '#080808' },
      { name: 'Saddle Tan', hex: '#874c1e' }
    ]
  },
  {
    id: 'custom-bespoke',
    name: 'Bespoke Atelier Consultation',
    price: 'Upon Request',
    category: 'Custom',
    description: 'A custom, collaborative journey to craft a shoe designed specifically around your foot profile, aesthetic values, and material desires. Includes draft patterns, personal mock-ups, and a private workshop fitting.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvBAbzLVDvLlTlWSFK9San0ut1wHd92x4JQWhp9IQxFFk-uaicWTKj18akhLEuiU2HwXqXztToQdC2DP6rslrRyKl4IdUeINRrKLN59X170eE36zxczL0suHmHtTOWpKSZkH4wpNNlcisGN76fxysJdR14Hu0_YMheW6IsDAbIB4AMPmgYimx4ZQ_xD9Ut1KA3mXPlDkAtD9DEPCUJbhWDnQYlQCb7JpP53P-xLGsT6fvuUlm4HgWnn5SI',
    specs: {
      leather: 'Your choice of Cordovan, French Boxcalf, Exotic hides or Suede',
      welt: ' Goodyear Welt, Hand-welted (Spade Sole option) or Norwegian construction',
      sole: 'Choice of Vibram Command, Dainite Studded rubber, or Oak Bark Leather',
      lining: 'Custom bespoke personalized laser-etched lining',
      lasts: 'Hand-sculpted bespoke wooden last matched to your individual feet measurements'
    },
    sizes: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    colors: [
      { name: 'Select From Workshop Swatches', hex: '#cea62c' }
    ]
  }
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    id: 'step-1',
    number: '01',
    title: 'Selection',
    subtitle: 'Acquiring the Canvas',
    description: 'Only the top 5% of full-grain hides from European tanneries are selected for our workshop.',
    details: [
      'Personally selected box calfskin from reputable French tanneries like Maison d\'Annonay.',
      'Inspected for flawless grain structure, supple flexibility, and consistent pore distribution.',
      'Sourced only via humane, eco-certified ethical farms ensuring sustainable leather sourcing.'
    ],
    duration: '12 Hours',
    artisanSkill: 'Master Grain Inspector'
  },
  {
    id: 'step-2',
    number: '02',
    title: 'Cutting',
    subtitle: 'The Art of Hand-Clicking',
    description: 'Hand-clicking ensures that only the strongest, most flawless parts of the leather are used.',
    details: [
      'Pattern parts cut individually by hand using traditional razor-sharp leather clicking knives.',
      'Directional hide tension is mapped to minimize stretching and maintain the shoe\'s silhouette.',
      'Eliminates grain minor flaws or growth marks, utilizing only premium segments representing pure perfection.'
    ],
    duration: '8 Hours',
    artisanSkill: 'Master Clicker (30+ Years Experience)'
  },
  {
    id: 'step-3',
    number: '03',
    title: 'Stitching',
    subtitle: 'Forming the Upper',
    description: 'Traditional waxed-thread stitching creates seams that last a lifetime and age beautifully.',
    details: [
      'Sewn together piece by piece by master seamstresses with custom-waxed linen threads.',
      'Double-lock stitch pattern ensures a seam will never unravel even if a stitch thread is sheared.',
      'Reinforced counters, delicate eyelet piping and tailored folding of leather edges.'
    ],
    duration: '16 Hours',
    artisanSkill: 'Senior Upper Closer'
  },
  {
    id: 'step-4',
    number: '04',
    title: 'Shaping',
    subtitle: 'The 72-Hour Lasting Cycle',
    description: 'Leather is lasted over our custom wooden forms for 72 hours to ensure permanent shape memory.',
    details: [
      'Uppers are thoroughly moisturized, then pulled tautly over physical wooden/beech lasts.',
      'Fixed using hand-hammered pincers and brass nails to settle properly around heel counters.',
      'Rested for 72 hours to guarantee permanent shape memory and perfect volumetric volume.'
    ],
    duration: '72 Hours',
    artisanSkill: 'Master Laster / Cordwainer'
  },
  {
    id: 'step-5',
    number: '05',
    title: 'Polishing',
    subtitle: 'The Hand-Applied Patina',
    description: 'Multiple layers of natural creams and waxes are applied by hand for a deep, rich patina.',
    details: [
      'Treated with nourishing organic shea butter, beeswax and natural pigment-rich conditions.',
      'Bone-bone bone rubbed down with smooth ivory instruments to seal grain pores completely.',
      'Finished with a detailed glacé shine, offering protective shields and deep mirror-like gradients.'
    ],
    duration: '14 Hours',
    artisanSkill: 'Polishing Artist & Patina Chemist'
  }
];

export const REVIEWS: Review[] = [
  {
    quote: '"The level of detail in my bespoke oxfords is something I haven\'t found in European luxury brands twice the price. The soul of Nepal is truly in every stitch."',
    author: 'Arthur Sinclair',
    role: 'Heritage Art Collector',
    location: 'London, UK',
    avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLu084wf3qTga3o80wo4qDQ6uf1B1ZRFdjCnH5aNlcYOMTSOWUbGxW8xGWLn02lYg_HZ4uzDrhQUH-jxzcre0LxmjYDgDo3jQYinOb36FkE1Ytrk_oQft597OqWXr0oMPgIzyNKSSO0MNyr6disB0jGEUpy1fqlkz9ACwe7wp6dLnav1D5-TS2kT2eeNxivMQgnWl44EfH8DHz8ymWs1_sMoXfcoX8AFXuIbO9xX3VLeJVKtpqV2MQZMtjI'
  },
  {
    quote: '"To feel high density closed-channel Goodyear welts crafted by hand in Kathmandu is otherworldly. They have exceeded the standards of Northamptonshire."',
    author: 'Hiroshi Tanaka',
    role: 'Sartorial Enthusiast',
    location: 'Tokyo, Japan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  {
    quote: '"The custom service was flawless. They created a custom last representing my highly distinct asymmetrical foot posture. The loafers fit like second skin."',
    author: 'Maximilian de Winter',
    role: 'Groom & Estate owner',
    location: 'Vienna, Austria',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
  }
];
