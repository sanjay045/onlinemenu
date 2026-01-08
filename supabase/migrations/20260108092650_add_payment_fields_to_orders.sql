/*
  # Add Payment Fields to Orders Table

  ## Changes
  - Add paymentMethod (text) - Payment method used (UPI, Card, Cash on Delivery, Pay Later)
  - Add paymentStatus (text) - Payment status (PAID, PENDING)
  - Add paymentId (text) - Unique payment identifier (fake generated ID)
  
  ## Notes
  - This is a fake payment system for demo purposes only
  - Payment fields store demo data only
  - No real payment processing occurs
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_method'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_method text DEFAULT 'Pending';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_status'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_status text DEFAULT 'PENDING';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_id'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_id text;
  END IF;
END $$;