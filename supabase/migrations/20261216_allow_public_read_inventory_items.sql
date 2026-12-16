-- Allow anonymous/storefront clients to read variant stock quantities from inventory_items
DROP POLICY IF EXISTS "Allow public read on inventory_items" ON public.inventory_items;
CREATE POLICY "Allow public read on inventory_items"
  ON public.inventory_items
  FOR SELECT
  USING (true);
