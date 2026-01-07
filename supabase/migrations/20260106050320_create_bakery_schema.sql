/*
  # Bakery Ordering System Schema

  ## Overview
  Simple bakery ordering system with customer login and order management.
  
  ## New Tables
  
  ### `customers`
  Stores customer information from login
  - `id` (uuid, primary key) - Unique customer identifier
  - `name` (text) - Customer name
  - `email` (text, unique) - Customer email
  - `created_at` (timestamptz) - Account creation timestamp
  
  ### `products`
  Stores bakery products (pastries, cakes, beverages, donuts)
  - `id` (uuid, primary key) - Unique product identifier
  - `name` (text) - Product name (flavor)
  - `category` (text) - Category (Pastry, Cake, Beverage, Donut)
  - `price` (decimal) - Product price
  - `image_url` (text) - Product image URL
  - `created_at` (timestamptz) - Product creation timestamp
  
  ### `orders`
  Stores customer orders
  - `id` (uuid, primary key) - Unique order identifier
  - `customer_id` (uuid, foreign key) - References customers
  - `customer_name` (text) - Customer name at time of order
  - `customer_email` (text) - Customer email at time of order
  - `total_price` (decimal) - Total order price
  - `created_at` (timestamptz) - Order creation timestamp
  
  ### `order_items`
  Stores individual items in each order
  - `id` (uuid, primary key) - Unique item identifier
  - `order_id` (uuid, foreign key) - References orders
  - `product_id` (uuid, foreign key) - References products
  - `product_name` (text) - Product name at time of order
  - `category` (text) - Product category
  - `quantity` (integer) - Quantity ordered
  - `unit_price` (decimal) - Price per unit at time of order
  - `subtotal` (decimal) - Line item subtotal
  
  ## Security
  Simple RLS policies that allow all operations (no authentication required)
  - All tables have RLS enabled
  - Policies allow all operations without restrictions
*/

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price decimal(10,2) NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  total_price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id),
  product_name text NOT NULL,
  category text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit_price decimal(10,2) NOT NULL,
  subtotal decimal(10,2) NOT NULL
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations on customers"
  ON customers
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations on products"
  ON products
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations on orders"
  ON orders
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations on order_items"
  ON order_items
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);