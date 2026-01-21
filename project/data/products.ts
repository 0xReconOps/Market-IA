export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'ebooks' | 'logos' | 'flyers' | 'mannequins';
  image: string;
  downloadLink: string;
  featured?: boolean;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  slug: 'ebooks' | 'logos' | 'flyers' | 'mannequins';
  image: string;
};

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Ebooks',
    description: 'Professional digital books and guides for your business',
    slug: 'ebooks',
    image: 'https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg',
  },
  {
    id: 'cat-2',
    name: 'Logos',
    description: 'Premium logo designs ready for immediate use',
    slug: 'logos',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
  },
  {
    id: 'cat-3',
    name: 'Flyers',
    description: 'Eye-catching flyer templates for marketing campaigns',
    slug: 'flyers',
    image: 'https://images.pexels.com/photos/6373/creative-smartphone-desk-pen.jpg',
  },
  {
    id: 'cat-4',
    name: 'Mannequins',
    description: 'Professional 3D mannequin models for design projects',
    slug: 'mannequins',
    image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg',
  },
];

export const products: Product[] = [
  // Ebooks
  {
    id: 'ebook-1',
    name: 'Digital Marketing Mastery',
    description: 'Complete guide to modern digital marketing strategies and tactics',
    price: 29.99,
    category: 'ebooks',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
    downloadLink: 'https://example.com/downloads/digital-marketing-mastery',
    featured: true,
  },
  {
    id: 'ebook-2',
    name: 'E-Commerce Success Blueprint',
    description: 'Step-by-step guide to building a profitable online store',
    price: 39.99,
    category: 'ebooks',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg',
    downloadLink: 'https://example.com/downloads/ecommerce-blueprint',
    featured: true,
  },
  {
    id: 'ebook-3',
    name: 'Social Media Growth Hacks',
    description: 'Proven strategies to grow your social media presence organically',
    price: 24.99,
    category: 'ebooks',
    image: 'https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg',
    downloadLink: 'https://example.com/downloads/social-media-hacks',
  },
  {
    id: 'ebook-4',
    name: 'Freelancer\'s Business Guide',
    description: 'Everything you need to start and scale your freelance business',
    price: 34.99,
    category: 'ebooks',
    image: 'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg',
    downloadLink: 'https://example.com/downloads/freelancer-guide',
  },
  {
    id: 'ebook-5',
    name: 'Passive Income Strategies',
    description: 'Build multiple streams of passive income with proven methods',
    price: 44.99,
    category: 'ebooks',
    image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg',
    downloadLink: 'https://example.com/downloads/passive-income',
  },
  // Logos
  {
    id: 'logo-1',
    name: 'Modern Tech Startup Logo Pack',
    description: 'Collection of 10 sleek, modern logos perfect for tech startups',
    price: 49.99,
    category: 'logos',
    image: 'https://images.pexels.com/photos/4226881/pexels-photo-4226881.jpeg',
    downloadLink: 'https://example.com/downloads/tech-logo-pack',
    featured: true,
  },
  {
    id: 'logo-2',
    name: 'Elegant Restaurant Logos',
    description: 'Sophisticated logo designs for restaurants and cafes',
    price: 39.99,
    category: 'logos',
    image: 'https://images.pexels.com/photos/1659437/pexels-photo-1659437.jpeg',
    downloadLink: 'https://example.com/downloads/restaurant-logos',
  },
  {
    id: 'logo-3',
    name: 'Fitness & Wellness Logos',
    description: 'Energetic logo designs for fitness brands and wellness centers',
    price: 44.99,
    category: 'logos',
    image: 'https://images.pexels.com/photos/4162487/pexels-photo-4162487.jpeg',
    downloadLink: 'https://example.com/downloads/fitness-logos',
  },
  {
    id: 'logo-4',
    name: 'Creative Agency Logo Bundle',
    description: 'Bold and creative logos for agencies and creative professionals',
    price: 54.99,
    category: 'logos',
    image: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg',
    downloadLink: 'https://example.com/downloads/agency-logos',
  },
  {
    id: 'logo-5',
    name: 'Minimalist Brand Logo Set',
    description: 'Clean, minimalist logos for modern brands and businesses',
    price: 59.99,
    category: 'logos',
    image: 'https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg',
    downloadLink: 'https://example.com/downloads/minimalist-logos',
    featured: true,
  },
  // Flyers
  {
    id: 'flyer-1',
    name: 'Real Estate Flyer Templates',
    description: 'Professional real estate marketing flyer templates',
    price: 19.99,
    category: 'flyers',
    image: 'https://images.pexels.com/photos/6044264/pexels-photo-6044264.jpeg',
    downloadLink: 'https://example.com/downloads/real-estate-flyers',
  },
  {
    id: 'flyer-2',
    name: 'Event Promotion Flyer Pack',
    description: 'Eye-catching templates for concerts, parties, and events',
    price: 24.99,
    category: 'flyers',
    image: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
    downloadLink: 'https://example.com/downloads/event-flyers',
    featured: true,
  },
  {
    id: 'flyer-3',
    name: 'Corporate Business Flyers',
    description: 'Professional flyer templates for corporate communications',
    price: 29.99,
    category: 'flyers',
    image: 'https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg',
    downloadLink: 'https://example.com/downloads/corporate-flyers',
  },
  {
    id: 'flyer-4',
    name: 'Restaurant Menu Flyers',
    description: 'Beautiful menu and promotional flyers for food businesses',
    price: 21.99,
    category: 'flyers',
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg',
    downloadLink: 'https://example.com/downloads/restaurant-flyers',
  },
  {
    id: 'flyer-5',
    name: 'Fitness Gym Flyer Templates',
    description: 'High-energy flyer designs for gyms and fitness centers',
    price: 22.99,
    category: 'flyers',
    image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg',
    downloadLink: 'https://example.com/downloads/gym-flyers',
  },
  // Mannequins
  {
    id: 'mannequin-1',
    name: 'Female Fashion Mannequin 3D Model',
    description: 'High-quality 3D female mannequin for fashion visualization',
    price: 69.99,
    category: 'mannequins',
    image: 'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg',
    downloadLink: 'https://example.com/downloads/female-mannequin',
    featured: true,
  },
  {
    id: 'mannequin-2',
    name: 'Male Business Mannequin 3D Model',
    description: 'Professional male mannequin for business attire displays',
    price: 69.99,
    category: 'mannequins',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    downloadLink: 'https://example.com/downloads/male-mannequin',
  },
  {
    id: 'mannequin-3',
    name: 'Athletic Sports Mannequin Pack',
    description: 'Dynamic athletic poses for sportswear and active wear',
    price: 79.99,
    category: 'mannequins',
    image: 'https://images.pexels.com/photos/371049/pexels-photo-371049.jpeg',
    downloadLink: 'https://example.com/downloads/athletic-mannequin',
  },
  {
    id: 'mannequin-4',
    name: 'Child Mannequin 3D Model',
    description: 'Realistic child mannequin for kids clothing displays',
    price: 64.99,
    category: 'mannequins',
    image: 'https://images.pexels.com/photos/1556710/pexels-photo-1556710.jpeg',
    downloadLink: 'https://example.com/downloads/child-mannequin',
  },
  {
    id: 'mannequin-5',
    name: 'Plus Size Mannequin Collection',
    description: 'Inclusive mannequin models for diverse sizing needs',
    price: 74.99,
    category: 'mannequins',
    image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg',
    downloadLink: 'https://example.com/downloads/plus-size-mannequin',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((category) => category.slug === slug);
};
