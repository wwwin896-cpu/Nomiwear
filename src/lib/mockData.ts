export type Series = 'NOMIVELO' | 'NOMIRUN' | 'NOMIGLACIER' | 'NOMIDIGITAL' | 'AI';

export type NomixTech = 'Adaptive' | 'Contrast' | 'Polar' | 'BlueShield' | 'Guard';

export interface Product {
  _id: string; name: string; oldName?: string; slug: string; price: number; compareAtPrice?: number;
  category: 'traditional' | 'ai';
  subcategory: 'optical' | 'sunglasses' | 'blue-light' | 'gaming' | 'driving' | 'ai';
  series: Series;
  nomix: NomixTech[];
  images: { url: string; alt: string }[];
  description: string;
  features: string[];
  tags: string[];
  lensOptions: string[];
  frameMaterial: string;
  frameShape: string;
  collections: string[];
}

export const mockProducts: Product[] = [
  // ═══ NOMIRUN — 跑步/铁三系列 ═══
  {
    _id: '1', name: 'Run Pro', oldName: 'One Pro', slug: 'nomi-one-pro', price: 79, compareAtPrice: 99,
    category: 'traditional', subcategory: 'driving', series: 'NOMIRUN', nomix: ['Contrast', 'Guard'],
    images: [{ url: '/images/products/run-pro.jpg', alt: 'Run Pro' }],
    description: 'Competitive running glasses with TR90 ultra-light frame, high-contrast NomiX Contrast lenses, and Rx option. Built for the road.',
    features: ['High Contrast', 'Rx Optional', 'Anti-Slip Nose Pads', '19g'],
    tags: ['running', 'contrast', 'tr90'],
    lensOptions: ['NomiX Contrast Road', 'NomiX Polar'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomirun'],
  },
  {
    _id: '2', name: 'Run Lite', oldName: 'Air', slug: 'nomi-air', price: 49,
    category: 'traditional', subcategory: 'optical', series: 'NOMIRUN', nomix: ['Guard'],
    images: [{ url: '/images/products/run-lite.jpg', alt: 'Run Lite' }],
    description: 'Featherlight 19g frame with anti-slip nose pads that grip harder when you sweat. Daily running and everyday wear.',
    features: ['19g Ultra Light', 'Anti-Slip Nose', 'UV400', 'TR90 Frame'],
    tags: ['running', 'lightweight', 'tr90'],
    lensOptions: ['NomiX BlueShield', 'NomiX Polar'], frameMaterial: 'TR90', frameShape: 'Round',
    collections: ['nomirun'],
  },
  {
    _id: '9', name: 'Run Elite', slug: 'nomi-run-elite', price: 109,
    category: 'traditional', subcategory: 'driving', series: 'NOMIRUN', nomix: ['Contrast', 'Guard'],
    images: [{ url: '/images/products/run-elite.jpg', alt: 'Run Elite' }],
    description: 'Triathlon flagship — titanium frame at 17g with NomiX Contrast for trail and road. Featherlight, unbreakable, race-ready.',
    features: ['Titanium 17g', 'NomiX Contrast', 'Rx Optional', '3-Year Warranty'],
    tags: ['running', 'triathlon', 'titanium'],
    lensOptions: ['NomiX Contrast Trail', 'NomiX Contrast Road'], frameMaterial: 'Titanium', frameShape: 'Wrap',
    collections: ['nomirun'],
  },

  // ═══ NOMIVELO — 骑行系列 ═══
  {
    _id: '6', name: 'Velo', oldName: 'Drive', slug: 'nomi-drive', price: 69,
    category: 'traditional', subcategory: 'driving', series: 'NOMIVELO', nomix: ['Polar', 'Guard'],
    images: [{ url: '/images/products/velo.jpg', alt: 'Velo' }],
    description: 'Entry road cycling glasses with NomiX Polar polarized lenses, UV400 protection, and anti-slip nose pads.',
    features: ['Polarized', 'UV400', 'Anti-Slip Nose', 'Ventilation'],
    tags: ['cycling', 'polarized', 'entry'],
    lensOptions: ['NomiX Polar', 'NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomivelo'],
  },
  {
    _id: '10', name: 'Velo Race', slug: 'nomi-velo-race', price: 99,
    category: 'traditional', subcategory: 'driving', series: 'NOMIVELO', nomix: ['Polar', 'Contrast', 'Guard'],
    images: [{ url: '/images/products/velo-race.jpg', alt: 'Velo Race' }],
    description: 'Aero race glasses — polarized optics with ventilation anti-fog and wind-tunnel-optimized frame. Built for the peloton.',
    features: ['Aero Frame', 'Vent Anti-Fog', 'NomiX Polar', 'SwapKit Compatible'],
    tags: ['cycling', 'race', 'aero'],
    lensOptions: ['NomiX Polar', 'NomiX Contrast Road'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomivelo'],
  },
  {
    _id: '11', name: 'Velo Pro', slug: 'nomi-velo-pro', price: 129,
    category: 'traditional', subcategory: 'driving', series: 'NOMIVELO', nomix: ['Adaptive', 'Polar', 'Guard'],
    images: [{ url: '/images/products/velo-pro.jpg', alt: 'Velo Pro' }],
    description: 'Flagship cycling glasses with NomiX Adaptive photochromic + Polar combination. One lens, every light condition. Rx available.',
    features: ['NomiX Adaptive', 'Polarized', 'Rx Optional', '3-Year Warranty'],
    tags: ['cycling', 'adaptive', 'flagship'],
    lensOptions: ['NomiX Adaptive', 'NomiX Polar'], frameMaterial: 'Titanium', frameShape: 'Wrap',
    collections: ['nomivelo'],
  },

  // ═══ NOMIGLACIER — 全天候自适应旗舰系列 ═══
  {
    _id: '12', name: 'Glacier One', slug: 'nomi-glacier-one', price: 139,
    category: 'traditional', subcategory: 'sunglasses', series: 'NOMIGLACIER', nomix: ['Adaptive', 'Guard'],
    images: [{ url: '/images/products/glacier-one.jpg', alt: 'Glacier One' }],
    description: 'The flagship. NomiX Adaptive photochromic with Cat 0-3 range, Trivex in-mold technology, 25-second switching. Never swap lenses again.',
    features: ['NomiX Adaptive Cat 0-3', 'Trivex In-Mold', '25s Switch', 'Double Warranty'],
    tags: ['adaptive', 'flagship', 'all-weather'],
    lensOptions: ['NomiX Adaptive', 'NomiX Polar'], frameMaterial: 'Titanium', frameShape: 'Wrap',
    collections: ['nomiglacier'],
  },
  {
    _id: '13', name: 'Glacier Shield', slug: 'nomi-glacier-shield', price: 119,
    category: 'traditional', subcategory: 'sunglasses', series: 'NOMIGLACIER', nomix: ['Adaptive', 'Polar', 'Guard'],
    images: [{ url: '/images/products/glacier-shield.jpg', alt: 'Glacier Shield' }],
    description: 'Photochromic + polarized in one lens. Ski, climb, ride, commute — Glacier Shield adapts to every adventure.',
    features: ['Adaptive + Polar', 'UV400', 'All-Weather', '3-Year Warranty'],
    tags: ['adaptive', 'polarized', 'all-weather'],
    lensOptions: ['NomiX Adaptive', 'NomiX Polar'], frameMaterial: 'TR90', frameShape: 'Shield',
    collections: ['nomiglacier'],
  },

  // ═══ NOMIDIGITAL — 数字生活系列 ═══
  {
    _id: '3', name: 'Digital Game', oldName: 'Game', slug: 'nomi-game', price: 89,
    category: 'traditional', subcategory: 'gaming', series: 'NOMIDIGITAL', nomix: ['BlueShield', 'Guard'],
    images: [{ url: '/images/products/digital-game.jpg', alt: 'Digital Game' }],
    description: 'Esports eyewear with NomiX BlueShield blue light filtering, wraparound coverage, and anti-slip temple grips.',
    features: ['Blue Light Filter', 'Wraparound', 'Anti-Slip Temples', 'Low Distortion'],
    tags: ['gaming', 'blueshield', 'esports'],
    lensOptions: ['NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomidigital'],
  },
  {
    _id: '4', name: 'Digital Shade', oldName: 'Shade', slug: 'nomi-shade', price: 59,
    category: 'traditional', subcategory: 'sunglasses', series: 'NOMIDIGITAL', nomix: ['Polar', 'Guard'],
    images: [{ url: '/images/products/digital-shade.jpg', alt: 'Digital Shade' }],
    description: 'Fashion sun with polarized NomiX Polar lenses and gradient tint. Urban commute style meets full sun defense.',
    features: ['Polarized', 'UV400', 'Gradient Tint'],
    tags: ['sunglasses', 'polarized', 'lifestyle'],
    lensOptions: ['NomiX Polar', 'NomiX BlueShield'], frameMaterial: 'Acetate', frameShape: 'Cat-Eye',
    collections: ['nomidigital'],
  },
  {
    _id: '5', name: 'Digital Lite', oldName: 'Lite', slug: 'nomi-lite', price: 39, compareAtPrice: 59,
    category: 'traditional', subcategory: 'blue-light', series: 'NOMIDIGITAL', nomix: ['BlueShield'],
    images: [{ url: '/images/products/digital-lite.jpg', alt: 'Digital Lite' }],
    description: 'The entry to NomiX optics — blue light filtering with UV400 at an unbeatable price. Your first professional pair.',
    features: ['Blue Light', 'UV400', 'Lightweight', 'Entry Level'],
    tags: ['blue-light', 'entry', 'student'],
    lensOptions: ['NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Round',
    collections: ['nomidigital'],
  },

  // ═══ AI 系列 ═══
  {
    _id: '7', name: 'AI One', slug: 'nomi-ai-one', price: 139,
    category: 'ai', subcategory: 'ai', series: 'AI', nomix: ['BlueShield'],
    images: [{ url: '/images/products/ai-one.jpg', alt: 'AI One' }],
    description: 'Smart living glasses — AI assistant, real-time translation, open-ear audio, and NomiX BlueShield all day.',
    features: ['AI Assistant', 'Real-time Translation', 'Open-Ear Audio', '14h Battery'],
    tags: ['ai', 'assistant', 'translation'],
    lensOptions: ['NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wayfarer',
    collections: ['ai'],
  },
  {
    _id: '8', name: 'AI Sport', slug: 'nomi-ai-sport', price: 179,
    category: 'ai', subcategory: 'ai', series: 'AI', nomix: ['Contrast', 'Guard'],
    images: [{ url: '/images/products/ai-sport.jpg', alt: 'AI Sport' }],
    description: 'Smart sports glasses — live performance HUD, voice coaching, and NomiX Contrast optics for the athlete.',
    features: ['Performance HUD', 'Voice Coach', 'Live Stats', 'NomiX Contrast'],
    tags: ['ai', 'sports', 'hud'],
    lensOptions: ['NomiX Contrast Road', 'NomiX Contrast Trail'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['ai'],
  },
];

// NomiX™ Optics technology platform
export const nomixTech: { id: NomixTech; name: string; type: string; desc: string; icon: string }[] = [
  { id: 'Adaptive', name: 'NomiX™ Adaptive', type: 'Photochromic', desc: 'Cat 0-3 range, Trivex in-mold. 25-second switching — never swap lenses again.', icon: '🌗' },
  { id: 'Contrast', name: 'NomiX™ Contrast', type: 'Contrast Boost', desc: 'Filters spectral crossover for terrain detail. Road / Trail dual variants.', icon: '⛰️' },
  { id: 'Polar', name: 'NomiX™ Polar', type: 'Polarized', desc: 'Eliminates glare from road, water, and snow. True color returns.', icon: '🕶️' },
  { id: 'BlueShield', name: 'NomiX™ BlueShield', type: 'Blue Light + UV400', desc: '40% blue light filter + 100% UVA/UVB/UVC. Built for the digital life.', icon: '💻' },
  { id: 'Guard', name: 'NomiX™ Guard', type: 'Nano Coating', desc: 'Anti-fog (200% standard) + scratch + hydrophobic. 3 years like new.', icon: '🛡️' },
];

// NomiX™ SwapKit lens sets
export const swapKits = [
  { id: 'road', name: 'SwapKit Road', price: 49, lenses: ['NomiX Polar', 'NomiX Contrast Road', 'Clear'], desc: 'For road cyclists — glare, contrast, and night clarity.' },
  { id: 'trail', name: 'SwapKit Trail', price: 49, lenses: ['NomiX Contrast Trail', 'NomiX Polar', 'Clear'], desc: 'For trail and MTB — terrain texture in every light.' },
  { id: 'allday', name: 'SwapKit All-Day', price: 59, lenses: ['NomiX Adaptive', 'NomiX BlueShield', 'Clear'], desc: 'For commuters — one kit from screen to street.' },
];

export interface BlogPost {
  _id: string; title: string; slug: string; excerpt: string; body: string;
  category: 'eye-health' | 'gaming' | 'productivity' | 'technology' | 'ai';
  author: string; publishedAt: string;
  coverImage: { url: string };
  tags: string[];
}

export const mockPosts: BlogPost[] = [
  { _id: 'b1', title: 'The Science of Blue Light: What 2026 Research Actually Says', slug: 'blue-light-science-2026', excerpt: 'New research challenges what we thought we knew about blue light exposure.', body: '', category: 'eye-health', author: 'Dr. Sarah Chen', publishedAt: '2026-07-28', coverImage: { url: '/images/blog/blue-light-science.jpg' }, tags: ['blue-light', 'research'] },
  { _id: 'b2', title: 'Why Pro Gamers Are Switching to Tech Eyewear', slug: 'pro-gamers-tech-eyewear', excerpt: 'From esports arenas to Twitch streams, pros are adopting specialized eyewear.', body: '', category: 'gaming', author: 'Marcus Lee', publishedAt: '2026-07-15', coverImage: { url: '/images/blog/pro-gamers.jpg' }, tags: ['gaming', 'performance'] },
  { _id: 'b3', title: 'Spatial Computing in 2026: Beyond the Hype', slug: 'spatial-computing-2026', excerpt: 'How XR smart glasses are quietly reshaping how we work, game, and connect.', body: '', category: 'ai', author: 'Alex Rivera', publishedAt: '2026-07-10', coverImage: { url: '/images/blog/spatial-computing.jpg' }, tags: ['ai', 'xr', 'spatial-computing'] },
  { _id: 'b4', title: 'Digital Eye Strain Is Costing You Sleep', slug: 'digital-eye-strain-sleep', excerpt: 'That midnight scroll is doing more damage than you think.', body: '', category: 'eye-health', author: 'Dr. Sarah Chen', publishedAt: '2026-06-30', coverImage: { url: '/images/blog/eye-strain-sleep.jpg' }, tags: ['eye-health', 'sleep'] },
  { _id: 'b5', title: 'Photochromic Lenses: The Complete 2026 Guide', slug: 'photochromic-lenses-guide', excerpt: 'Auto-tinting lenses have come a long way. Here is everything you need to know.', body: '', category: 'technology', author: 'Nomiwear Team', publishedAt: '2026-06-18', coverImage: { url: '/images/blog/photochromic-guide.jpg' }, tags: ['technology', 'lenses'] },
  { _id: 'b6', title: 'NomiX Adaptive: Never Swap Lenses Again', slug: 'nomix-adaptive-never-swap', excerpt: 'Inside our flagship photochromic technology — how Cat 0-3 Trivex lenses work.', body: '', category: 'technology', author: 'Nomiwear Team', publishedAt: '2026-06-05', coverImage: { url: '/images/blog/nomix-adaptive.jpg' }, tags: ['nomix', 'adaptive', 'photochromic'] },
];
