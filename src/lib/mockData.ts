export interface Product {
  _id: string; name: string; slug: string; price: number; compareAtPrice?: number;
  category: 'traditional' | 'ai';
  subcategory: 'optical' | 'sunglasses' | 'blue-light' | 'gaming' | 'driving' | 'ai';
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
  {
    _id: '1', name: 'Nomi One Pro', slug: 'nomi-one-pro', price: 79, compareAtPrice: 99,
    category: 'traditional', subcategory: 'blue-light',
    images: [{ url: '/images/product-nomi-one-pro.jpg', alt: 'Nomi One Pro' }],
    description: 'Our flagship smart eyewear. AI-enhanced vision, all-day blue light protection, and aerospace-grade titanium frame.',
    features: ['Blue Light Filter', 'UV400', 'Photochromic', 'Titanium'],
    tags: ['blue-light', 'premium', 'photochromic'],
    lensOptions: ['Standard', 'Blue Light', 'Transition'], frameMaterial: 'Titanium', frameShape: 'Rectangle',
    collections: ['digital-nomad'],
  },
  {
    _id: '2', name: 'Nomi Air', slug: 'nomi-air', price: 49,
    category: 'traditional', subcategory: 'optical',
    images: [{ url: '/images/product-nomi-air.jpg', alt: 'Nomi Air' }],
    description: 'Featherlight daily optical frames. TR90 material at just 19g — you will forget you are wearing them.',
    features: ['19g Weight', 'TR90 Frame', 'Blue Light'],
    tags: ['tr90', 'lightweight', 'optical'],
    lensOptions: ['Standard', 'Blue Light'], frameMaterial: 'TR90', frameShape: 'Round',
    collections: ['digital-nomad'],
  },
  {
    _id: '3', name: 'Nomi Game', slug: 'nomi-game', price: 89,
    category: 'traditional', subcategory: 'gaming',
    images: [{ url: '/images/product-nomi-game.jpg', alt: 'Nomi Game' }],
    description: 'Built for gamers. Anti-glare coating, enhanced contrast optics, and zero-lag clarity.',
    features: ['Anti-Glare', 'Enhanced Contrast', 'Zero-Lag'],
    tags: ['gaming', 'anti-glare'],
    lensOptions: ['Gaming Optimized'], frameMaterial: 'Titanium', frameShape: 'Aviator',
    collections: ['pro-gamer'],
  },
  {
    _id: '4', name: 'Nomi Shade', slug: 'nomi-shade', price: 59,
    category: 'traditional', subcategory: 'sunglasses',
    images: [{ url: '/images/product-nomi-shade.jpg', alt: 'Nomi Shade' }],
    description: 'Fashion-forward sunglasses with polarized lenses and UV400 protection.',
    features: ['Polarized', 'UV400', 'Gradient Tint'],
    tags: ['sunglasses', 'polarized'],
    lensOptions: ['Polarized', 'Gradient'], frameMaterial: 'Acetate', frameShape: 'Cat-Eye',
    collections: ['street-style'],
  },
  {
    _id: '5', name: 'Nomi Lite', slug: 'nomi-lite', price: 39, compareAtPrice: 59,
    category: 'traditional', subcategory: 'blue-light',
    images: [{ url: '/images/product-nomi-lite.jpg', alt: 'Nomi Lite' }],
    description: 'Affordable blue light protection without compromise. Lightweight frames, essential filtering.',
    features: ['Blue Light', 'Lightweight', 'Entry Level'],
    tags: ['blue-light', 'lightweight', 'entry'],
    lensOptions: ['Blue Light'], frameMaterial: 'TR90', frameShape: 'Round',
    collections: ['digital-nomad'],
  },
  {
    _id: '6', name: 'Nomi Drive', slug: 'nomi-drive', price: 69,
    category: 'traditional', subcategory: 'driving',
    images: [{ url: '/images/product-nomi-drive.jpg', alt: 'Nomi Drive' }],
    description: 'Night driving optimized eyewear. Anti-glare coating cuts headlight halos by 70%.',
    features: ['Anti-Glare', 'Yellow Tint', 'UV400'],
    tags: ['driving', 'anti-glare'],
    lensOptions: ['Anti-Glare', 'Yellow Tint'], frameMaterial: 'Titanium', frameShape: 'Rectangle',
    collections: ['night-driver'],
  },
  {
    _id: '7', name: 'Nomi Vision Pro', slug: 'nomi-vision-pro', price: 299,
    category: 'ai', subcategory: 'ai',
    images: [{ url: '/images/product-nomi-vision-pro.jpg', alt: 'Nomi Vision Pro' }],
    description: 'Next-gen XR smart glasses with spatial computing, gesture control, and a 120" virtual display. Powered by the Nomi Neural Engine.',
    features: ['Spatial Computing', 'Gesture Control', '120" Virtual Display', 'Neural Engine'],
    tags: ['ai', 'xr', 'spatial-computing'],
    lensOptions: ['XR Optics'], frameMaterial: 'Magnesium Alloy', frameShape: 'Wrap',
    collections: ['ai-collection'],
  },
  {
    _id: '8', name: 'Nomi Vision Lite', slug: 'nomi-vision-lite', price: 199,
    category: 'ai', subcategory: 'ai',
    images: [{ url: '/images/product-nomi-vision-lite.jpg', alt: 'Nomi Vision Lite' }],
    description: 'Affordable AI smart glasses with real-time translation, voice assistant, and all-day blue light protection.',
    features: ['Real-time Translation', 'Voice Assistant', 'Blue Light', '14h Battery'],
    tags: ['ai', 'translation', 'assistant'],
    lensOptions: ['Smart Display'], frameMaterial: 'TR90', frameShape: 'Wayfarer',
    collections: ['ai-collection'],
  },
];

export interface BlogPost {
  _id: string; title: string; slug: string; excerpt: string; body: string;
  category: 'eye-health' | 'gaming' | 'productivity' | 'technology' | 'ai';
  author: string; publishedAt: string;
  coverImage: { url: string };
  tags: string[];
}

export const mockPosts: BlogPost[] = [
  { _id: 'b1', title: 'The Science of Blue Light: What 2026 Research Actually Says', slug: 'blue-light-science-2026', excerpt: 'New research challenges what we thought we knew about blue light exposure.', body: '', category: 'eye-health', author: 'Dr. Sarah Chen', publishedAt: '2026-07-28', coverImage: { url: '' }, tags: ['blue-light', 'research'] },
  { _id: 'b2', title: 'Why Pro Gamers Are Switching to Tech Eyewear', slug: 'pro-gamers-tech-eyewear', excerpt: 'From esports arenas to Twitch streams, pros are adopting specialized eyewear.', body: '', category: 'gaming', author: 'Marcus Lee', publishedAt: '2026-07-15', coverImage: { url: '' }, tags: ['gaming', 'performance'] },
  { _id: 'b3', title: 'Spatial Computing in 2026: Beyond the Hype', slug: 'spatial-computing-2026', excerpt: 'How XR smart glasses are quietly reshaping how we work, game, and connect.', body: '', category: 'ai', author: 'Alex Rivera', publishedAt: '2026-07-10', coverImage: { url: '' }, tags: ['ai', 'xr', 'spatial-computing'] },
  { _id: 'b4', title: 'Digital Eye Strain Is Costing You Sleep', slug: 'digital-eye-strain-sleep', excerpt: 'That midnight scroll is doing more damage than you think.', body: '', category: 'eye-health', author: 'Dr. Sarah Chen', publishedAt: '2026-06-30', coverImage: { url: '' }, tags: ['eye-health', 'sleep'] },
  { _id: 'b5', title: 'Photochromic Lenses: The Complete 2026 Guide', slug: 'photochromic-lenses-guide', excerpt: 'Auto-tinting lenses have come a long way. Here is everything you need to know.', body: '', category: 'technology', author: 'Nomiwear Team', publishedAt: '2026-06-18', coverImage: { url: '' }, tags: ['technology', 'lenses'] },
  { _id: 'b6', title: 'Nothing Beats This Combo: XR Glasses + Neckband', slug: 'nothing-beats-xr-combo', excerpt: 'The Viture Pro XR + neckband combo proves that wearable computing has arrived.', body: '', category: 'ai', author: 'Alex Rivera', publishedAt: '2026-06-05', coverImage: { url: '' }, tags: ['ai', 'xr', 'viture'] },
];
