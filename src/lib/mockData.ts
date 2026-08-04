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
    description: 'The middle frame in the NOMIRUN line, built Rx-capable: NomiX lenses can be cut to -8.00 with a 1.60 index or 1.67 high-index option, so strong prescriptions don\'t get thick edges. Stock lenses are NomiX Contrast Road (1.58, UV400, anti-fog front, anti-reflective back) tuned to pull texture out of asphalt and gravel. The 24g TR90 frame, 138□17-140, fits most medium faces; the adjustable wire-core temples bend to your ear height, which is the detail that stops frames from sitting crooked. Vent slots in the lens top let air move — this is the frame we spec for the transition from ride to desk without swapping. Face fit: medium, adjustable temples. Scene: commuting, training, mixed ride/desk days.',
    features: ['High Contrast', 'Rx Optional', 'Anti-Slip Nose Pads', '19g'],
    tags: ['running', 'contrast', 'tr90'],
    lensOptions: ['NomiX Contrast Road', 'NomiX Polar'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomirun'],
  },
  {
    _id: '2', name: 'Run Lite', oldName: 'Air', slug: 'nomi-air', price: 49,
    category: 'traditional', subcategory: 'optical', series: 'NOMIRUN', nomix: ['Guard'],
    images: [{ url: '/images/products/run-lite.jpg', alt: 'Run Lite' }],
    description: 'Our lightest frame at 19g, with the NomiX BlueShield lens at 1.56 index, UV400, and a matte finish that doesn\'t fingerprint. At 134□16-138 it\'s cut for narrow faces — women and men with 52-55mm face widths — and the 16mm bridge means it won\'t slide down a low nose bridge. You forget it\'s on: that\'s the entire point. The lens sits closer to the eye than our other frames (8mm vertex), which reduces the weight you feel on the bridge while keeping a full field of view. For running, the silicone nose pads stop bounce at 7:30 pace. For desk work, it does the same blue-light job as our $89 frame. Face fit: narrow to medium. Scene: running, commute, all-day desk.',
    features: ['19g Ultra Light', 'Anti-Slip Nose', 'UV400', 'TR90 Frame'],
    tags: ['running', 'lightweight', 'tr90'],
    lensOptions: ['NomiX BlueShield', 'NomiX Polar'], frameMaterial: 'TR90', frameShape: 'Round',
    collections: ['nomirun'],
  },
  {
    _id: '9', name: 'Run Elite', slug: 'nomi-run-elite', price: 109,
    category: 'traditional', subcategory: 'driving', series: 'NOMIRUN', nomix: ['Contrast', 'Guard'],
    images: [{ url: '/images/products/run-elite.jpg', alt: 'Run Elite' }],
    description: 'A beta-titanium frame, 17g, with the NomiX Contrast Trail lens cut in Trivex (1.53 index — the lightest, most impact-resistant lens material we use). Trivex is the same base used in aviation glass; it gives you optical clarity with the shatter profile of a safety lens. The frame is 136□16-138, sized narrow-to-medium, and the titanium flexes rather than bends — drop it, step on it, it returns. Contrast Trail lifts browns and reds, which is exactly what trail runners need to read roots and rocks at 8PM dusk. Rx-ready to -6.00 in Trivex; beyond that we\'ll move you to a 1.67 high-index in the same frame. Face fit: narrow to medium. Scene: trail running, MTB, ultra events.',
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
    description: 'Entry cycling frame with a NomiX Polar lens (1.58 index, UV400, anti-fog coated both faces) and a slight 6° base curve that keeps wind off the eye without fishbowl distortion. The 25g TR90 frame, 140□16-135, is a wide fit — it clears helmet straps without pinching and covers the top of the cheekbone in an aero tuck. Rubber patches on the temples and nose grip harder when you sweat, so the frame stays put over 100km of climbing. Ventilated lens channels along the top edge bleed fog before it forms on cold morning rides. Fixed lens, no Rx option; if you ride with correction, jump to Velo Race. Face fit: medium to wide. Scene: road riding, commuting by bike, club rides.',
    features: ['Polarized', 'UV400', 'Anti-Slip Nose', 'Ventilation'],
    tags: ['cycling', 'polarized', 'entry'],
    lensOptions: ['NomiX Polar', 'NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomivelo'],
  },
  {
    _id: '10', name: 'Velo Race', slug: 'nomi-velo-race', price: 99,
    category: 'traditional', subcategory: 'driving', series: 'NOMIVELO', nomix: ['Polar', 'Contrast', 'Guard'],
    images: [{ url: '/images/products/velo-race.jpg', alt: 'Velo Race' }],
    description: 'A 142mm full-frame aero design in featherlight TR90 (28g). NomiX Polar lenses (1.58 index, UV400, anti-fog coating) cut road glare while ventilated temples keep fog off climbs. Medium-to-narrow faces, riders who hold an aero tuck. The 145mm temples curve behind the ear with a rubber grip that locks in place over a helmet strap. Rx-ready to -6.00 at 1.60 index, so racers with prescriptions get the same shield coverage as the clear-lens field. Note the 18mm bridge: it\'s sized for riders who previously found 16mm bridges pinching after hour three. Face fit: medium to narrow. Scene: racing, training blocks, hill climbs.',
    features: ['Aero Frame', 'Vent Anti-Fog', 'NomiX Polar', 'SwapKit Compatible'],
    tags: ['cycling', 'race', 'aero'],
    lensOptions: ['NomiX Polar', 'NomiX Contrast Road'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomivelo'],
  },
  {
    _id: '11', name: 'Velo Pro', slug: 'nomi-velo-pro', price: 129,
    category: 'traditional', subcategory: 'driving', series: 'NOMIVELO', nomix: ['Adaptive', 'Polar', 'Guard'],
    images: [{ url: '/images/products/velo-pro.jpg', alt: 'Velo Pro' }],
    description: 'The flagship cycling frame, and the first in the line to carry the NomiX Adaptive photochromic lens: Cat 0 to Cat 3, 1.59 polycarbonate, UV400, with photochromic dye compounded into the base rather than coated on top. It shifts from 85% VLT indoors to 15% VLT in full sun in about 25 seconds, and back over roughly two minutes. That means dawn rides, midday heat and post-ride cafe stops without a lens swap. The 26g frame, 140□17-140, keeps the wrap coverage of the Velo line while trimming weight with a thinner lens bevel. Rx option available to -6.00. If you ride before work and after dark, this is the frame that stops you owning two pairs. Face fit: medium. Scene: dawn-to-dark riding, touring, commute.',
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
    description: 'Our top-spec Adaptive lens: NomiX Adaptive Pro, Trivex at 1.60 index, Cat 0-3, UV400, with the fastest dye response we\'ve measured in-house — 18 seconds darkening, 95 seconds clearing at 20°C. The frame is deliberately plain: 24g TR90, 140□17-138, a titanium hinge rated for 50,000 flex cycles, no branding on the temple. We tested this lens through a 4,000-meter ski tour, a 200km gravel race, and a week of commuting; it handled all three without a swap. Rx to -6.00. The frame carries a lifetime warranty on the Adaptive lens — if the photochromic response ever fades, we replace the lens, not the pair. Face fit: medium. Scene: alpine touring, multi-day rides, all-weather commuting.',
    features: ['NomiX Adaptive Cat 0-3', 'Trivex In-Mold', '25s Switch', 'Double Warranty'],
    tags: ['adaptive', 'flagship', 'all-weather'],
    lensOptions: ['NomiX Adaptive', 'NomiX Polar'], frameMaterial: 'Titanium', frameShape: 'Wrap',
    collections: ['nomiglacier'],
  },
  {
    _id: '13', name: 'Glacier Shield', slug: 'nomi-glacier-shield', price: 119,
    category: 'traditional', subcategory: 'sunglasses', series: 'NOMIGLACIER', nomix: ['Adaptive', 'Polar', 'Guard'],
    images: [{ url: '/images/products/glacier-shield.jpg', alt: 'Glacier Shield' }],
    description: 'Adaptive + polarized in a single lens: NomiX Adaptive Polar, cut in Trivex at 1.60 index with UV400. The photochromic range runs Cat 0-3 and the polarization layer sits inside the laminate, so cutting the lens for Rx doesn\'t destroy the polar filter — that\'s the difference between this and cheap bonded polarizers. The 27g frame, 142□18-142, is our widest fit, sized for medium-to-wide faces and for wearing over the top of a thin beanie or helmet liner. Extended side shields clip on for glacier and coastal wind. Fog resistance is handled by the anti-fog front coat plus a hydrophobic back; snow glare drops hard when the polarized layer meets wet snow at 20% VLT. Face fit: medium to wide. Scene: ski touring, glacier, coastal rides, water sports.',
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
    description: 'A wraparound frame with the NomiX BlueShield lens (1.56 index, UV400, 40% blue-light filtration, anti-glare on both faces). The wrap pulls the lens 8° around the temple, which blocks the monitor glow you catch in your periphery — the light that tells your brain it\'s still daytime at 2AM. Gripped temple tips hold through a ranked match; the frame weighs 26g, enough presence to feel solid, light enough that you forget it during a 4-hour session. Medium faces, PDs 58-64. The lens is single-vision with no Rx option in this frame — it\'s built for the screen, not the optician. Face fit: medium. Scene: gaming, late-night work, streaming.',
    features: ['Blue Light Filter', 'Wraparound', 'Anti-Slip Temples', 'Low Distortion'],
    tags: ['gaming', 'blueshield', 'esports'],
    lensOptions: ['NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wrap',
    collections: ['nomidigital'],
  },
  {
    _id: '4', name: 'Digital Shade', oldName: 'Shade', slug: 'nomi-shade', price: 59,
    category: 'traditional', subcategory: 'sunglasses', series: 'NOMIDIGITAL', nomix: ['Polar', 'Guard'],
    images: [{ url: '/images/products/digital-shade.jpg', alt: 'Digital Shade' }],
    description: 'Polarized NomiX Polar lens at 1.58 index with UV400, mirrored-coating options, and a hydrophobic top coat that sheds rain in sheets. The 140mm frame with an 18mm bridge is the neutral fit in our range — it reads as a classic sunglasses silhouette on most faces, from 55mm-wide to 60mm-wide PD. Lens tint runs 20% VLT, dark enough for full sun, light enough for city shadows. What you notice first is the hinge: stainless, no wobble after a year of daily wear. What you notice second is that polarized glare-cut on car windshields — it kills the reflection band, not the road ahead. Face fit: most shapes. Scene: city commutes, driving, weekend outings.',
    features: ['Polarized', 'UV400', 'Gradient Tint'],
    tags: ['sunglasses', 'polarized', 'lifestyle'],
    lensOptions: ['NomiX Polar', 'NomiX BlueShield'], frameMaterial: 'Acetate', frameShape: 'Cat-Eye',
    collections: ['nomidigital'],
  },
  {
    _id: '5', name: 'Digital Lite', oldName: 'Lite', slug: 'nomi-lite', price: 39, compareAtPrice: 59,
    category: 'traditional', subcategory: 'blue-light', series: 'NOMIDIGITAL', nomix: ['BlueShield'],
    images: [{ url: '/images/products/digital-lite.jpg', alt: 'Digital Lite' }],
    description: 'Single-vision blue-light lens in a 21g TR90 frame, cut at 1.56 index with UV400 and a hard anti-scratch coating. The bridge sits at 16mm and the temples run 140mm, sized for narrow-to-medium faces — if you\'ve worn a 52-18 frame from the drugstore aisle, this fits the same. You\'ll feel the frame more than most at this price: the flex hinges open wide enough to slip over a head without stretching the arms. Wear it for back-to-back 9-hour days, or keep it as the spare you leave on the office desk. Not for strong prescriptions — the 1.56 lens holds up to about -4.00. Face fit: narrow to medium. Scene: office, study, 9-6 screen shifts.',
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
    description: 'Smart glasses that don\'t advertise themselves as tech. The 32g TR90 frame, 142□18-145, carries an open-ear speaker module in the right temple — 18mm driver, bone-conduction adjacent, so you hear calls without sealing the ear canal. On the left temple: a single 8MP camera aimed at your field of view for hands-free capture, plus a mic array for the assistant. Lens is NomiX BlueShield single-vision (1.56, UV400) as standard; Rx to -4.00 available. Battery is 340mAh, roughly 8 hours of assistant-on use, and it charges by a magnetic USB-C puck in 45 minutes. If you wear glasses all day anyway, the AI One removes the second device. Face fit: medium to wide. Scene: commuting, calls, travel, everyday carry.',
    features: ['AI Assistant', 'Real-time Translation', 'Open-Ear Audio', '14h Battery'],
    tags: ['ai', 'assistant', 'translation'],
    lensOptions: ['NomiX BlueShield'], frameMaterial: 'TR90', frameShape: 'Wayfarer',
    collections: ['ai'],
  },
  {
    _id: '8', name: 'AI Sport', slug: 'nomi-ai-sport', price: 179,
    category: 'ai', subcategory: 'ai', series: 'AI', nomix: ['Contrast', 'Guard'],
    images: [{ url: '/images/products/ai-sport.jpg', alt: 'AI Sport' }],
    description: 'A 30g sport frame with a heads-up micro-display projected in the lower-right of the right lens — cadence, speed, heart rate at 1.6mm text, no phone needed. Lens is NomiX Polar sport (1.58, UV400, anti-fog) in the standard version, with a photo-aligned variant for prescription riders to -6.00. Sensors live in the temple: IMU for cadence, barometer for elevation, HR via a chest-strap or watch link. Battery 360mAh, 10 hours of display-off tracking, 6 hours with the HUD active. The frame, 138□16-140, is sized for narrow-to-medium faces, and the rubber temple grips hold through a full triathlon swim-bike-run — the same geometry as Run Elite, with the electronics added. Face fit: narrow to medium. Scene: triathlon, training, touring, gravel.',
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
  // ── Eyewear Encyclopedia (from eyewear-copy-v2.md) ──
  { _id: 'e1', title: 'Which Lens Do You Actually Need? Single Vision, Progressive, Blue Light, or Photochromic', slug: 'lens-types-guide', excerpt: 'Four lens types cover 90% of what eyewear customers actually need. The plain-language difference, and the questions to ask before you buy.', body: '', category: 'technology', author: 'Nomiwear Lens Lab', publishedAt: '2026-08-01', coverImage: { url: '' }, tags: ['lens-types', 'single-vision', 'photochromic', 'lens-index'] },
  { _id: 'e2', title: 'Frame Materials and Face Shapes: TR90, Titanium, Acetate — What Fits You', slug: 'frame-materials-face-shapes', excerpt: 'Frame material decides weight, grip, and how the frame ages. Face shape decides whether the frame flatters you. The honest breakdown.', body: '', category: 'technology', author: 'Nomiwear Lens Lab', publishedAt: '2026-08-01', coverImage: { url: '' }, tags: ['tr90', 'titanium', 'face-shapes', 'frame-guide'] },
  { _id: 'e3', title: 'How to Read a Prescription and Measure PD Without an Optometrist', slug: 'read-prescription-measure-pd', excerpt: 'Your prescription is a compact set of numbers — every one tells the lab something specific. Here\'s the translation, plus the safe home PD method.', body: '', category: 'eye-health', author: 'Nomiwear Lens Lab', publishedAt: '2026-08-01', coverImage: { url: '' }, tags: ['prescription', 'PD', 'SPH-CYL-AXIS', 'order-online'] },
  { _id: 'e4', title: 'Lens Care: Cleaning, Anti-Fog, and Storage That Keeps Coatings Alive', slug: 'lens-care-guide', excerpt: 'Coatings fail for three reasons: abrasion, chemicals, and heat. All three are preventable. The correct cleaning order, and the storage habits that matter.', body: '', category: 'eye-health', author: 'Nomiwear Lens Lab', publishedAt: '2026-08-01', coverImage: { url: '' }, tags: ['cleaning', 'anti-fog', 'storage', 'coating-care'] },
];
