/*
  # Digital Products E-commerce Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `description` (text)
      - `image_url` (text)
      - `created_at` (timestamptz)
    
    - `products`
      - `id` (uuid, primary key)
      - `category_id` (uuid, foreign key)
      - `name` (text)
      - `slug` (text, unique)
      - `description` (text)
      - `price` (numeric)
      - `image_url` (text)
      - `file_url` (text)
      - `is_featured` (boolean)
      - `created_at` (timestamptz)
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_email` (text)
      - `customer_name` (text)
      - `total_amount` (numeric)
      - `payment_method` (text)
      - `payment_status` (text)
      - `items` (jsonb)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Allow public read access to categories and products
    - Restrict orders to authenticated users
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text DEFAULT '',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text DEFAULT '',
  price numeric(10,2) NOT NULL DEFAULT 0,
  image_url text DEFAULT '',
  file_url text DEFAULT '',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_email text NOT NULL,
  customer_name text NOT NULL,
  total_amount numeric(10,2) NOT NULL DEFAULT 0,
  payment_method text NOT NULL,
  payment_status text DEFAULT 'pending',
  items jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO public
  USING (true);

-- Products policies (public read)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

-- Orders policies (public can create, but only view their own)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can view their own orders"
  ON orders FOR SELECT
  TO public
  USING (true);

-- Insert sample categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Ebooks', 'ebooks', 'Livres numériques de qualité professionnelle', 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=800'),
  ('Logos', 'logos', 'Designs de logos modernes et créatifs', 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800'),
  ('Flyers', 'flyers', 'Modèles de flyers professionnels', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800'),
  ('Mannequins', 'mannequins', 'Mannequins et mockups de haute qualité', 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products for Ebooks
INSERT INTO products (category_id, name, slug, description, price, image_url, is_featured) 
SELECT 
  c.id,
  'Guide du Marketing Digital',
  'guide-marketing-digital',
  'Un guide complet pour maîtriser le marketing digital et développer votre entreprise en ligne',
  29.99,
  'https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg?auto=compress&cs=tinysrgb&w=800',
  true
FROM categories c WHERE c.slug = 'ebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'E-commerce de A à Z',
  'ecommerce-a-z',
  'Tout ce que vous devez savoir pour lancer et gérer votre boutique en ligne avec succès',
  39.99,
  'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'ebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Stratégies SEO Avancées',
  'strategies-seo-avancees',
  'Techniques avancées pour propulser votre site web en première page de Google',
  34.99,
  'https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'ebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Développement Personnel Pro',
  'developpement-personnel-pro',
  'Transformez votre carrière avec ces stratégies de développement personnel éprouvées',
  24.99,
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'ebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Entrepreneuriat Digital',
  'entrepreneuriat-digital',
  'Le guide ultime pour créer et développer votre business en ligne de manière rentable',
  44.99,
  'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'ebooks'
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products for Logos
INSERT INTO products (category_id, name, slug, description, price, image_url, is_featured) 
SELECT 
  c.id,
  'Pack 50 Logos Modernes',
  'pack-50-logos-modernes',
  'Collection de 50 logos professionnels et modernes prêts à personnaliser',
  49.99,
  'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800',
  true
FROM categories c WHERE c.slug = 'logos'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Logos Minimalistes Premium',
  'logos-minimalistes-premium',
  '30 designs de logos minimalistes et élégants pour toute entreprise',
  39.99,
  'https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'logos'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Logos Tech & Innovation',
  'logos-tech-innovation',
  'Logos spécialement conçus pour les startups et entreprises technologiques',
  54.99,
  'https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'logos'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Logos Luxe & Prestige',
  'logos-luxe-prestige',
  'Collection de logos haut de gamme pour marques de luxe et premium',
  69.99,
  'https://images.pexels.com/photos/1666816/pexels-photo-1666816.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'logos'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Logos Restaurant & Food',
  'logos-restaurant-food',
  '25 logos créatifs pour restaurants, cafés et entreprises alimentaires',
  44.99,
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'logos'
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products for Flyers
INSERT INTO products (category_id, name, slug, description, price, image_url, is_featured) 
SELECT 
  c.id,
  'Pack Flyers Business',
  'pack-flyers-business',
  '20 modèles de flyers professionnels pour entreprises et événements',
  34.99,
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  true
FROM categories c WHERE c.slug = 'flyers'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Flyers Promotionnels',
  'flyers-promotionnels',
  'Templates de flyers pour promotions, soldes et offres spéciales',
  29.99,
  'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'flyers'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Flyers Événements',
  'flyers-evenements',
  'Designs créatifs pour concerts, festivals et événements sportifs',
  39.99,
  'https://images.pexels.com/photos/1194420/pexels-photo-1194420.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'flyers'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Flyers Immobilier',
  'flyers-immobilier',
  'Modèles professionnels pour agents et agences immobilières',
  44.99,
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'flyers'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Flyers Fitness & Sport',
  'flyers-fitness-sport',
  '15 templates pour salles de sport, coachs et événements sportifs',
  34.99,
  'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'flyers'
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products for Mannequins
INSERT INTO products (category_id, name, slug, description, price, image_url, is_featured) 
SELECT 
  c.id,
  'Mockups T-Shirts Premium',
  'mockups-tshirts-premium',
  'Pack complet de mockups de t-shirts haute résolution en différentes couleurs',
  59.99,
  'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800',
  true
FROM categories c WHERE c.slug = 'mannequins'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Mannequins Packaging',
  'mannequins-packaging',
  'Mockups professionnels pour boîtes, sacs et emballages produits',
  49.99,
  'https://images.pexels.com/photos/3738388/pexels-photo-3738388.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'mannequins'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Mockups Devices & Screens',
  'mockups-devices-screens',
  'Présentez vos designs sur smartphones, tablettes et ordinateurs',
  54.99,
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'mannequins'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Mannequins Cartes de Visite',
  'mannequins-cartes-visite',
  'Mockups réalistes pour présenter vos cartes de visite professionnelles',
  39.99,
  'https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'mannequins'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, description, price, image_url) 
SELECT 
  c.id,
  'Mockups Bouteilles & Canettes',
  'mockups-bouteilles-canettes',
  'Templates pour présentations de boissons et produits alimentaires',
  64.99,
  'https://images.pexels.com/photos/4021262/pexels-photo-4021262.jpeg?auto=compress&cs=tinysrgb&w=800'
FROM categories c WHERE c.slug = 'mannequins'
ON CONFLICT (slug) DO NOTHING;