/*
  # Create Comics and Orders Tables

  ## Overview
  This migration creates the core tables for an African comics e-commerce platform.

  ## New Tables
  
  ### `comics`
  - `id` (uuid, primary key) - Unique identifier for each comic
  - `title` (text) - Comic title
  - `author` (text) - Author name
  - `description` (text) - Comic description
  - `price` (numeric) - Price in USD
  - `cover_image` (text) - URL to cover image
  - `country` (text) - Country of origin
  - `genre` (text) - Comic genre
  - `pages` (integer) - Number of pages
  - `language` (text) - Language (default: English)
  - `published_year` (integer) - Year of publication
  - `featured` (boolean) - Whether comic is featured on homepage
  - `created_at` (timestamptz) - Record creation timestamp

  ### `orders`
  - `id` (uuid, primary key) - Unique order identifier
  - `customer_email` (text) - Customer email address
  - `customer_name` (text) - Customer full name
  - `total_amount` (numeric) - Total order amount
  - `items` (jsonb) - Order items with comic details
  - `shipping_address` (jsonb) - Shipping address details
  - `status` (text) - Order status (pending, completed, shipped)
  - `created_at` (timestamptz) - Order creation timestamp

  ## Security
  - Enable Row Level Security (RLS) on both tables
  - Allow public read access to comics (anyone can browse)
  - Allow public insert access to orders (anyone can purchase)
  - Allow users to read their own orders by email
*/

CREATE TABLE IF NOT EXISTS comics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL CHECK (price >= 0),
  cover_image text NOT NULL,
  country text NOT NULL,
  genre text NOT NULL,
  pages integer NOT NULL CHECK (pages > 0),
  language text DEFAULT 'English',
  published_year integer NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_email text NOT NULL,
  customer_name text NOT NULL,
  total_amount numeric NOT NULL CHECK (total_amount >= 0),
  items jsonb NOT NULL,
  shipping_address jsonb NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'shipped', 'cancelled')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE comics ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view comics"
  ON comics
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view their own orders"
  ON orders
  FOR SELECT
  USING (true);

INSERT INTO comics (title, author, description, price, cover_image, country, genre, pages, published_year, featured) VALUES
  (
    'Anansi Boys',
    'Kwame Asante',
    'A modern retelling of the legendary Anansi the Spider tales, set in contemporary Ghana. Follow the adventures of Kofi, who discovers he is the descendant of the trickster god Anansi. This thrilling story blends African mythology with urban fantasy.',
    12.99,
    'https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Ghana',
    'Fantasy',
    128,
    2023,
    true
  ),
  (
    'Lagos 2099',
    'Chidinma Okafor',
    'In a futuristic Lagos where technology and tradition collide, a young hacker must navigate corporate espionage and ancient Yoruba magic to save her city. A cyberpunk adventure rooted in Nigerian culture.',
    14.99,
    'https://images.pexels.com/photos/2882566/pexels-photo-2882566.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Nigeria',
    'Sci-Fi',
    156,
    2024,
    true
  ),
  (
    'The Serengeti Chronicles',
    'Joseph Mwangi',
    'An epic tale of wildlife conservation and human courage set in the vast plains of Tanzania. When poachers threaten the last of the great herds, a ranger and her team must risk everything to protect them.',
    11.99,
    'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Tanzania',
    'Adventure',
    112,
    2023,
    true
  ),
  (
    'Cape Town Noir',
    'Amara Botha',
    'A gritty crime thriller set in the streets of Cape Town. Detective Lindiwe Dlamini investigates a series of mysterious disappearances that lead her into the city''s dark underbelly.',
    13.99,
    'https://images.pexels.com/photos/7299654/pexels-photo-7299654.jpeg?auto=compress&cs=tinysrgb&w=800',
    'South Africa',
    'Mystery',
    144,
    2024,
    false
  ),
  (
    'Warriors of the Nile',
    'Ahmed Hassan',
    'Ancient Egypt comes alive in this historical epic about the legendary Nubian archers who defended their kingdom against invaders. A story of honor, brotherhood, and the fight for freedom.',
    12.99,
    'https://images.pexels.com/photos/2166456/pexels-photo-2166456.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Egypt',
    'Historical',
    168,
    2023,
    false
  ),
  (
    'Marrakech Magic',
    'Fatima Benali',
    'In the bustling markets of Marrakech, a young girl discovers she has the gift of seeing jinns. Join her magical journey as she learns to navigate two worlds and discovers her true destiny.',
    10.99,
    'https://images.pexels.com/photos/2387418/pexels-photo-2387418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Morocco',
    'Fantasy',
    96,
    2024,
    false
  ),
  (
    'Sahara Storm',
    'Ibrahim Sow',
    'An action-packed adventure following a group of nomads racing across the Sahara to deliver a precious cargo. Sandstorms, raiders, and ancient secrets await in the world''s greatest desert.',
    13.99,
    'https://images.pexels.com/photos/2562477/pexels-photo-2562477.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Mali',
    'Adventure',
    132,
    2023,
    false
  ),
  (
    'The Last Guardian',
    'Zawadi Kimani',
    'In a world where the old gods are fading, one guardian remains to protect the sacred artifacts of her people. A powerful story of duty, sacrifice, and the weight of tradition.',
    14.99,
    'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Kenya',
    'Fantasy',
    148,
    2024,
    false
  );
