export interface StyleDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  palette: string[];
  image: string;
}

export const STYLES: StyleDef[] = [
  {
    id: 'japandi',
    name: 'Japandi',
    tagline: 'Japanese + Scandinavian',
    description:
      'A serene fusion of Japanese wabi-sabi and Scandinavian functionality. Warm woods, paper textures, and uncluttered calm in every corner.',
    palette: ['#D8CFC0', '#A89B85', '#5B5348'],
    image:
      'https://images.pexels.com/photos/8251487/pexels-photo-8251487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'quiet-luxury',
    name: 'Quiet Luxury',
    tagline: 'Elegant and expensive look',
    description:
      'Understated opulence through tactile fabrics, muted tones, and impeccable tailoring. Luxury that whispers, never shouts.',
    palette: ['#C9BFAE', '#8F8578', '#3E3A34'],
    image:
      'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    tagline: 'Clean and simple',
    description:
      'Less, but better. Crisp surfaces, hidden storage, and breathing room that turns your space into a canvas of calm.',
    palette: ['#F2F0EC', '#C7C3BB', '#6E6A63'],
    image:
      'https://images.pexels.com/photos/19866404/pexels-photo-19866404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'maximalist',
    name: 'Maximalist',
    tagline: 'Bold and creative',
    description:
      'More is more. Layered patterns, jewel tones, and collected treasures that make every wall tell a story.',
    palette: ['#D96C3F', '#7A9E7E', '#3B2E4A'],
    image:
      'https://images.pexels.com/photos/27255286/pexels-photo-27255286.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    tagline: 'Raw urban aesthetics',
    description:
      'Exposed brick, blackened steel, and polished concrete. Warehouse soul meets downtown edge in a loft-inspired retreat.',
    palette: ['#B0A99F', '#6B6560', '#2B2926'],
    image:
      'https://images.pexels.com/photos/7031834/pexels-photo-7031834.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    tagline: 'Artistic and natural',
    description:
      'Rattan, macramé, and sun-washed textiles. A free-spirited blend of plants, patterns, and wanderlust.',
    palette: ['#E4C29F', '#C97B4A', '#7C5C3E'],
    image:
      'https://images.pexels.com/photos/7181914/pexels-photo-7181914.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'art-deco',
    name: 'Art Deco',
    tagline: 'Vintage luxury',
    description:
      'Gatsby-era glamour with brass inlays, velvet seating, and geometric motifs. Roaring twenties confidence, modern comfort.',
    palette: ['#E8D5A3', '#1F4B4B', '#141414'],
    image:
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    tagline: 'Modern elegance',
    description:
      'Today\'s best of every world. Sleek lines, neutral backdrops, and curated statement pieces that stay timeless.',
    palette: ['#EDEBE6', '#B5ADA2', '#4A463F'],
    image:
      'https://images.pexels.com/photos/7045921/pexels-photo-7045921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    tagline: 'Warm and earthy',
    description:
      'Sun-baked plaster, terracotta pots, and olive tones. Coastal evenings and slow living, every single day.',
    palette: ['#E9B489', '#C1673B', '#8A5A3B'],
    image:
      'https://images.pexels.com/photos/6010260/pexels-photo-6010260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'biophilic',
    name: 'Biophilic',
    tagline: 'Nature-inspired',
    description:
      'Living walls, natural light, and organic textures. A home that breathes with you and blurs the line between inside and out.',
    palette: ['#DCE5D0', '#7FA070', '#4C6744'],
    image:
      'https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'futuristic',
    name: 'Futuristic',
    tagline: 'Next-generation interiors',
    description:
      'LED coves, glossy surfaces, and sculptural silhouettes. A glimpse of 2040, installed in your living room today.',
    palette: ['#0FD9D0', '#5B6EF5', '#0E0F1A'],
    image:
      'https://images.pexels.com/photos/8357327/pexels-photo-8357327.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'modern-indian',
    name: 'Modern Indian',
    tagline: 'Indian contemporary',
    description:
      'Handcrafted wood, block-printed textiles, and jewel accents. Heritage craftsmanship reimagined for city living.',
    palette: ['#E3C285', '#B96A3C', '#5E3A2A'],
    image:
      'https://images.pexels.com/photos/5779553/pexels-photo-5779553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    tagline: 'Bright and comfortable',
    description:
      'Hygge at home. Pale woods, soft throws, and daylight-maximizing whites that make winters feel warm.',
    palette: ['#F5F2EC', '#D3C7B4', '#8B7E6A'],
    image:
      'https://images.pexels.com/photos/19966766/pexels-photo-19966766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'neo-classical',
    name: 'Neo-classical',
    tagline: 'Timeless sophistication',
    description:
      'Crown mouldings, symmetry, and restrained grandeur. Classical architecture softened for the modern family.',
    palette: ['#EFE9DC', '#B9AE9A', '#6E6353'],
    image:
      'https://images.pexels.com/photos/7535046/pexels-photo-7535046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'modern-rustic',
    name: 'Modern Rustic',
    tagline: 'Natural textures',
    description:
      'Reclaimed timber, stone accents, and cozy layering. Countryside warmth with a crisp contemporary finish.',
    palette: ['#DCBE96', '#9C7048', '#57422F'],
    image:
      'https://images.pexels.com/photos/30266114/pexels-photo-30266114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const ROOM_TYPES = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Home Office',
  'Kids Room',
  'Balcony',
];

export const BUDGET_LEVELS = [
  { id: 'essential', label: 'Essential', hint: 'Under ₹1L' },
  { id: 'comfort', label: 'Comfort', hint: '₹1L – ₹3L' },
  { id: 'premium', label: 'Premium', hint: '₹3L – ₹8L' },
  { id: 'luxury', label: 'Luxury', hint: '₹8L+' },
];

export const COLOR_PREFS = [
  { id: 'warm', label: 'Warm Neutrals', swatch: '#D9B98F' },
  { id: 'cool', label: 'Cool Greys', swatch: '#9BA8B5' },
  { id: 'earthy', label: 'Earthy Tones', swatch: '#A9774B' },
  { id: 'jewel', label: 'Jewel Tones', swatch: '#2E6E63' },
  { id: 'monochrome', label: 'Monochrome', swatch: '#2B2B2B' },
  { id: 'pastel', label: 'Soft Pastels', swatch: '#D8C7D6' },
];

export const ORIGIN_PREFS = [
  { id: 'indian', label: 'Indian Styles' },
  { id: 'international', label: 'International Styles' },
  { id: 'blend', label: 'A Blend of Both' },
];

export const LUXURY_LEVELS = ['Cozy', 'Polished', 'Upscale', 'Palatial'];

export const SAMPLE_ROOMS = [
  {
    label: 'Empty Living Room',
    image:
      'https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    label: 'Sunlit Apartment',
    image:
      'https://images.pexels.com/photos/3284980/pexels-photo-3284980.png?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    label: 'Minimal Bedroom',
    image:
      'https://images.pexels.com/photos/6782479/pexels-photo-6782479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export interface BudgetLine {
  component: string;
  amount: number;
}

export const BUDGET_COMPONENTS: BudgetLine[] = [
  { component: 'Furniture & Upholstery', amount: 35000 },
  { component: 'Lighting', amount: 12000 },
  { component: 'Curtains & Soft Furnishings', amount: 8000 },
  { component: 'Flooring', amount: 25000 },
  { component: 'Wall Design & Paint', amount: 15000 },
];

export const CITIES = [
  { id: 'metro', label: 'Metro City (Mumbai / Delhi / Bengaluru)', factor: 1.2 },
  { id: 'tier2', label: 'Tier-2 City (Pune / Jaipur / Kochi)', factor: 1.0 },
  { id: 'town', label: 'Smaller Town', factor: 0.85 },
];

export const MATERIALS = [
  { id: 'standard', label: 'Standard Finish', factor: 1.0 },
  { id: 'premium', label: 'Premium Finish', factor: 1.45 },
  { id: 'signature', label: 'Signature / Designer', factor: 2.1 },
];

export interface ProductDef {
  name: string;
  category: string;
  price: number;
  image: string;
  styles: string[];
}

export const PRODUCTS: ProductDef[] = [
  {
    name: 'Tufted Leather Armchair',
    category: 'Seating',
    price: 42990,
    image:
      'https://images.pexels.com/photos/14110168/pexels-photo-14110168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Neo-classical'],
  },
  {
    name: 'Sculpted Black Accent Chair',
    category: 'Seating',
    price: 18990,
    image:
      'https://images.pexels.com/photos/39680454/pexels-photo-39680454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Futuristic', 'Minimalist'],
  },
  {
    name: 'Emerald Leather Lounge Pair',
    category: 'Seating',
    price: 56990,
    image:
      'https://images.pexels.com/photos/1647662/pexels-photo-1647662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Art Deco', 'Maximalist'],
  },
  {
    name: 'Matte Black Pendant Cluster',
    category: 'Lighting',
    price: 8490,
    image:
      'https://images.pexels.com/photos/13108827/pexels-photo-13108827.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Industrial', 'Minimalist'],
  },
  {
    name: 'Crystal Cascade Chandelier',
    category: 'Lighting',
    price: 32990,
    image:
      'https://images.pexels.com/photos/415052/pexels-photo-415052.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Art Deco'],
  },
  {
    name: 'Caged Industrial Wall Light',
    category: 'Lighting',
    price: 4990,
    image:
      'https://images.pexels.com/photos/27224402/pexels-photo-27224402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Industrial', 'Modern Rustic'],
  },
  {
    name: 'Oak & Linen Pendant Light',
    category: 'Lighting',
    price: 6290,
    image:
      'https://images.pexels.com/photos/2123426/pexels-photo-2123426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Scandinavian', 'Japandi'],
  },
  {
    name: 'Carved Wooden Chandelier',
    category: 'Lighting',
    price: 27990,
    image:
      'https://images.pexels.com/photos/23020540/pexels-photo-23020540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Modern Indian', 'Neo-classical'],
  },
  {
    name: 'Curved Abstract Ceiling Fixture',
    category: 'Lighting',
    price: 19990,
    image:
      'https://images.pexels.com/photos/26964369/pexels-photo-26964369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Futuristic', 'Contemporary'],
  },
  {
    name: 'Boho Rattan Lounge Chair',
    category: 'Seating',
    price: 15990,
    image:
      'https://images.pexels.com/photos/10974994/pexels-photo-10974994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Bohemian', 'Mediterranean'],
  },
  {
    name: 'Textured Boucle Sofa Set',
    category: 'Seating',
    price: 78990,
    image:
      'https://images.pexels.com/photos/6969778/pexels-photo-6969778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Quiet Luxury', 'Scandinavian'],
  },
  {
    name: 'Sunlit Loft Seating Nook',
    category: 'Set Inspiration',
    price: 94990,
    image:
      'https://images.pexels.com/photos/30183164/pexels-photo-30183164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    styles: ['Modern Rustic', 'Biophilic'],
  },
];
