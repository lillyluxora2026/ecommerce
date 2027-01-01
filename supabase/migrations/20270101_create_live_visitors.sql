-- Track active storefront visitors for the ERP live visitor counter
CREATE TABLE IF NOT EXISTS public.live_visitors (
  session_id text PRIMARY KEY,
  current_path text,
  last_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_live_visitors_last_seen
  ON public.live_visitors(last_seen_at DESC);

ALTER TABLE public.live_visitors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admin read access on live_visitors" ON public.live_visitors;
CREATE POLICY "Admin read access on live_visitors"
  ON public.live_visitors
  FOR SELECT
  TO authenticated
  USING (true);
