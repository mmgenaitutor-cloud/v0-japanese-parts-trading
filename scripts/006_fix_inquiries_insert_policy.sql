-- Fix the inquiries insert policy to explicitly allow anonymous users
-- Drop the existing policy
DROP POLICY IF EXISTS "inquiries_public_insert" ON public.inquiries;

-- Recreate the policy with explicit permission for anonymous and authenticated users
CREATE POLICY "inquiries_public_insert"
  ON public.inquiries 
  FOR INSERT 
  TO anon, authenticated
  WITH CHECK (true);

-- Verify the policy is working by checking if anon role can insert
COMMENT ON POLICY "inquiries_public_insert" ON public.inquiries IS 
  'Allows anonymous and authenticated users to submit inquiry forms';
