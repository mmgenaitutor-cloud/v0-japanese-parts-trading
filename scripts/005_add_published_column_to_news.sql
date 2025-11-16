-- Migration: Add published column to news table
-- This adds the missing published column to the existing news table

-- Add published column with default value true
ALTER TABLE news 
ADD COLUMN IF NOT EXISTS published BOOLEAN DEFAULT true NOT NULL;

-- Update existing rows to be published
UPDATE news SET published = true WHERE published IS NULL;

-- Add index for better query performance
CREATE INDEX IF NOT EXISTS idx_news_published ON news(published);

-- Update the RLS policy to include published filter (optional, for security)
-- This ensures only published news can be read by public
DROP POLICY IF EXISTS news_public_read ON news;
CREATE POLICY news_public_read ON news
  FOR SELECT
  USING (published = true);

-- Comment on column
COMMENT ON COLUMN news.published IS 'Whether the news article is published and visible to public';
