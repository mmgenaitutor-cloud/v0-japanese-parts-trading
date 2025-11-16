-- Migration: Update inquiries table to match current form fields
-- This adds new columns for customer type, company details, category, other details, budget, and newsletter

-- Add customer_type column (individual or company)
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS customer_type TEXT CHECK (customer_type IN ('individual', 'company'));

-- Add company_details column for additional company information
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS company_details TEXT;

-- Add category column to distinguish inquiry types (car, spare, other)
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS category TEXT CHECK (category IN ('car', 'spare', 'other'));

-- Add other_details column for "other" category inquiries
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS other_details TEXT;

-- Add budget column to store customer's budget range
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS budget NUMERIC(12, 2);

-- Add newsletter column to track newsletter subscription preference
ALTER TABLE public.inquiries
ADD COLUMN IF NOT EXISTS newsletter BOOLEAN DEFAULT false;

-- Add comment to explain the table structure
COMMENT ON COLUMN public.inquiries.customer_type IS 'Type of customer: individual or company';
COMMENT ON COLUMN public.inquiries.company_details IS 'Additional company information (registration, tax ID, etc.)';
COMMENT ON COLUMN public.inquiries.category IS 'Inquiry category: car (new/used), spare (parts), or other';
COMMENT ON COLUMN public.inquiries.other_details IS 'Free-form details for "other" category inquiries';
COMMENT ON COLUMN public.inquiries.budget IS 'Customer budget range in USD';
COMMENT ON COLUMN public.inquiries.newsletter IS 'Whether customer wants to subscribe to newsletter';

-- Create index on category for faster filtering
CREATE INDEX IF NOT EXISTS idx_inquiries_category ON public.inquiries(category);

-- Create index on customer_type for faster filtering
CREATE INDEX IF NOT EXISTS idx_inquiries_customer_type ON public.inquiries(customer_type);

-- Create index on budget for range queries
CREATE INDEX IF NOT EXISTS idx_inquiries_budget ON public.inquiries(budget);
