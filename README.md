# Sweet Treats Bakery - Full-Stack Ordering Application

A simple, beginner-friendly bakery ordering web application with separate interfaces for customers and owners.

## Features

### Customer Side
- Simple login (name + email only)
- Browse bakery products by category (Pastry, Cake, Beverage, Donut)
- View product details with images and prices
- Add items to cart with +/- quantity buttons
- Live cart count and total price
- Place orders with checkout

### Owner Side
- Simple owner login (name + email only)
- View all customer orders in real-time
- See order details including customer information
- Track total orders, revenue, and unique customers
- View individual order items with quantities and prices

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Backend**: Supabase REST API

## Project Structure

```
src/
├── components/
│   ├── CustomerLogin.tsx      # Customer login page
│   ├── OwnerLogin.tsx         # Owner login page
│   ├── CustomerShop.tsx       # Customer shopping interface
│   ├── OwnerDashboard.tsx     # Owner orders dashboard
│   └── ProductCard.tsx        # Product card component
├── lib/
│   └── supabase.ts            # Supabase client configuration
├── App.tsx                     # Main app with routing logic
└── main.tsx                    # Entry point
```

## Database Schema

### Tables

1. **customers** - Stores customer information
   - id (uuid, primary key)
   - name (text)
   - email (text, unique)
   - created_at (timestamptz)

2. **products** - Stores bakery products
   - id (uuid, primary key)
   - name (text)
   - category (text)
   - price (decimal)
   - image_url (text)
   - created_at (timestamptz)

3. **orders** - Stores customer orders
   - id (uuid, primary key)
   - customer_id (uuid, foreign key)
   - customer_name (text)
   - customer_email (text)
   - total_price (decimal)
   - created_at (timestamptz)

4. **order_items** - Stores individual items in orders
   - id (uuid, primary key)
   - order_id (uuid, foreign key)
   - product_id (uuid, foreign key)
   - product_name (text)
   - category (text)
   - quantity (integer)
   - unit_price (decimal)
   - subtotal (decimal)

## How to Use

### For Customers:
1. Click "Shop Now" on the homepage
2. Enter your name and email
3. Browse products by category
4. Use +/- buttons to select quantity
5. Click "Add to Cart"
6. Click the cart icon to view your cart
7. Click "Place Order" to complete your purchase

### For Owners:
1. Click "Access Dashboard" on the homepage
2. Enter your name and email
3. View all orders in the dashboard
4. Click "View Details" to see order information
5. Track orders, revenue, and customers in real-time

## Development

The application is already configured and ready to use. The dev server starts automatically.

To build for production:
```bash
npm run build
```

## Notes

- Login is intentionally simple (no passwords) as requested
- All data is stored in Supabase database
- Images are placeholder URLs from Pexels
- RLS policies are permissive for easy access
- Real-time updates on the owner dashboard
- Mobile-responsive design

## Product Categories

- **Pastry**: Chocolate Croissant, Almond Pastry, Butter Croissant, Cheese Danish
- **Cake**: Chocolate Cake, Vanilla Cake, Red Velvet Cake, Strawberry Shortcake
- **Beverage**: Caramel Latte, Cappuccino, Hot Chocolate, Iced Coffee
- **Donut**: Glazed Donut, Chocolate Donut, Strawberry Donut, Boston Cream Donut
