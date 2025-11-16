-- Create inquiries table for customer quote requests
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Customer Information
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  company_name TEXT,
  country TEXT NOT NULL,
  
  -- Part Information
  part_name TEXT NOT NULL,
  part_number TEXT,
  vehicle_make TEXT,
  vehicle_model TEXT,
  vehicle_year TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  condition_preference TEXT,
  
  -- Additional Details
  message TEXT,
  urgency TEXT CHECK (urgency IN ('Standard', 'Urgent', 'Very Urgent')),
  preferred_contact_method TEXT,
  
  -- Status and Tracking
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'In Progress', 'Quoted', 'Completed', 'Cancelled')),
  admin_notes TEXT,
  quote_amount DECIMAL(10, 2),
  quote_sent_at TIMESTAMPTZ,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert inquiries (public form submission)
CREATE POLICY "inquiries_public_insert"
  ON public.inquiries FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can read inquiries (for admin use)
CREATE POLICY "inquiries_authenticated_read"
  ON public.inquiries FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- Only authenticated users can update inquiries (for admin use)
CREATE POLICY "inquiries_authenticated_update"
  ON public.inquiries FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- Only authenticated users can delete inquiries (for admin use)
CREATE POLICY "inquiries_authenticated_delete"
  ON public.inquiries FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_customer_email ON public.inquiries(customer_email);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_urgency ON public.inquiries(urgency);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
