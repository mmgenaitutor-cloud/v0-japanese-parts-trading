-- Create news articles table
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  full_content TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  tags TEXT[], -- Array of tags
  author TEXT DEFAULT 'Mohnish Trading',
  published_date DATE NOT NULL DEFAULT CURRENT_DATE,
  -- Added published boolean column for filtering
  published BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all news articles
CREATE POLICY "news_public_read"
  ON public.news FOR SELECT
  USING (true);

-- Only authenticated users can insert news (for admin use)
CREATE POLICY "news_authenticated_insert"
  ON public.news FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Only authenticated users can update news (for admin use)
CREATE POLICY "news_authenticated_update"
  ON public.news FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- Only authenticated users can delete news (for admin use)
CREATE POLICY "news_authenticated_delete"
  ON public.news FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_news_category ON public.news(category);
CREATE INDEX IF NOT EXISTS idx_news_published_date ON public.news(published_date DESC);
-- Added index for published column
CREATE INDEX IF NOT EXISTS idx_news_published ON public.news(published);
CREATE INDEX IF NOT EXISTS idx_news_featured ON public.news(featured);
CREATE INDEX IF NOT EXISTS idx_news_created_at ON public.news(created_at DESC);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_news_updated_at
  BEFORE UPDATE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
