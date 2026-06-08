export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  colors?: { name: string; hex: string }[];
}

export const products: Product[] = [
  {
    id: 'solana-vase',
    name: 'Solana Vase',
    price: 129,
    description: 'Handmade ceramic vase in matte cream-white finish with organic irregular shape. Each piece is unique, shaped by hand in our partner studio in Portugal.',
    image: '/assets/product-ceramic-vase.jpg',
    category: 'Decor',
    colors: [
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Terracotta', hex: '#C67B5C' },
      { name: 'Sage', hex: '#B5BFB4' },
    ],
  },
  {
    id: 'heath-throw',
    name: 'Heath Throw',
    price: 189,
    description: 'Luxuriously soft linen throw blanket in warm oatmeal. Woven from 100% European flax and pre-washed for immediate comfort.',
    image: '/assets/product-linen-throw.jpg',
    category: 'Textiles',
    colors: [
      { name: 'Oatmeal', hex: '#E8DDD0' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
  },
  {
    id: 'koto-stool',
    name: 'Koto Stool',
    price: 349,
    description: 'Small round walnut wood stool with three tapered legs. The rich grain of solid American walnut makes each stool one of a kind.',
    image: '/assets/product-walnut-stool.jpg',
    category: 'Furniture',
  },
  {
    id: 'nami-basket',
    name: 'Nami Basket',
    price: 95,
    description: 'Large woven storage basket in natural rattan with a rounded oval shape and two small handles. Handmade by artisans in Vietnam.',
    image: '/assets/product-woven-basket.jpg',
    category: 'Storage',
  },
  {
    id: 'yuki-floor-lamp',
    name: 'Yuki Floor Lamp',
    price: 520,
    description: 'Tall arc floor lamp with a natural linen drum shade and matte black metal base. Provides warm ambient lighting for any living space.',
    image: '/assets/editorial-lamp.jpg',
    category: 'Lighting',
  },
  {
    id: 'linden-chair',
    name: 'Linden Chair',
    price: 1280,
    description: 'Sculptural oak frame meets hand-woven paper cord in a chair that honors Danish craft tradition. Made to order by artisans in Copenhagen.',
    image: '/assets/editorial-chair.jpg',
    category: 'Furniture',
  },
];

export const hotspotProducts: Product[] = [
  {
    id: 'mira-sofa',
    name: 'Mira Sofa',
    price: 2400,
    description: 'Low-profile cream linen sofa with walnut wooden legs. The perfect centerpiece for a serene living room.',
    image: '/assets/lifestyle-room.jpg',
    category: 'Furniture',
  },
  {
    id: 'terra-coffee-table',
    name: 'Terra Coffee Table',
    price: 890,
    description: 'Natural oak coffee table with a ceramic bowl centerpiece. Minimal and refined.',
    image: '/assets/editorial-table.jpg',
    category: 'Furniture',
  },
  {
    id: 'earthen-abstract-print',
    name: 'Earthen Abstract Print',
    price: 340,
    description: 'Large abstract painting in earth tones. Printed on museum-quality archival paper.',
    image: '/assets/lifestyle-room.jpg',
    category: 'Art',
  },
  {
    id: 'jute-woven-rug',
    name: 'Jute Woven Rug',
    price: 650,
    description: 'Handwoven natural jute rug with organic texture. Durable and timeless.',
    image: '/assets/hero-bg.jpg',
    category: 'Textiles',
  },
];

export const testimonials = [
  {
    id: 1,
    quote: "The Linden chair arrived perfectly packaged and even more beautiful in person. The craftsmanship is extraordinary — you can feel the care in every joint. It has become the favorite seat in our home.",
    name: "Sarah Chen",
    location: "Portland, OR",
    avatar: "/assets/testimonial-avatar.jpg",
  },
  {
    id: 2,
    quote: "We furnished our entire living room through Maren, and the quality exceeded every expectation. The customer service team helped us choose pieces that worked together beautifully. Worth every penny.",
    name: "Marcus Webb",
    location: "Austin, TX",
    avatar: "/assets/testimonial-avatar.jpg",
  },
  {
    id: 3,
    quote: "I've purchased homeware from many premium brands, but Maren stands apart. The attention to detail, the packaging, the unboxing experience — it all feels like receiving a gift from a friend who truly understands design.",
    name: "Yuki Tanaka",
    location: "San Francisco, CA",
    avatar: "/assets/testimonial-avatar.jpg",
  },
];
