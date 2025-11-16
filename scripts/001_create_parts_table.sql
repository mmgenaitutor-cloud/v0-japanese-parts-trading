-- Create parts catalog table
CREATE TABLE IF NOT EXISTS public.parts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  subcategory TEXT,
  condition TEXT NOT NULL CHECK (condition IN ('New', 'Used - Excellent', 'Used - Good', 'Refurbished')),
  brand TEXT,
  part_number TEXT,
  compatibility TEXT[], -- Array of compatible vehicle models
  price DECIMAL(10, 2),
  stock_status TEXT NOT NULL CHECK (stock_status IN ('In Stock', 'Low Stock', 'Out of Stock', 'Pre-Order')),
  image_url TEXT,
  additional_images TEXT[], -- Array of additional image URLs
  specifications JSONB, -- Flexible JSON field for various specs
  weight_kg DECIMAL(10, 2),
  dimensions TEXT,
  origin_country TEXT DEFAULT 'Japan',
  warranty_months INTEGER,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.parts ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all parts
CREATE POLICY "parts_public_read"
  ON public.parts FOR SELECT
  USING (true);

-- Only authenticated users can insert parts (for admin use)
CREATE POLICY "parts_authenticated_insert"
  ON public.parts FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Only authenticated users can update parts (for admin use)
CREATE POLICY "parts_authenticated_update"
  ON public.parts FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- Only authenticated users can delete parts (for admin use)
CREATE POLICY "parts_authenticated_delete"
  ON public.parts FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_parts_category ON public.parts(category);
CREATE INDEX IF NOT EXISTS idx_parts_brand ON public.parts(brand);
CREATE INDEX IF NOT EXISTS idx_parts_stock_status ON public.parts(stock_status);
CREATE INDEX IF NOT EXISTS idx_parts_featured ON public.parts(featured);
CREATE INDEX IF NOT EXISTS idx_parts_created_at ON public.parts(created_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_parts_updated_at
  BEFORE UPDATE ON public.parts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
