-- Fix get_admin_dashboard_summary to use grand_total when total_amount is 0
-- and sum all paid orders so year rollovers don't zero out recent orders.
CREATE OR REPLACE FUNCTION public.get_admin_dashboard_summary()
RETURNS TABLE (
  products_count bigint,
  orders_count bigint,
  users_count bigint,
  revenue_ytd numeric
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    (SELECT count(*)::bigint FROM public.products) AS products_count,
    (SELECT count(*)::bigint FROM public.orders) AS orders_count,
    (SELECT count(*)::bigint FROM public.users) AS users_count,
    (
      SELECT coalesce(
        sum(
          CASE
            WHEN coalesce(orders.grand_total, 0) > 0 THEN orders.grand_total
            ELSE coalesce(orders.total_amount, 0)
          END
        ),
        0
      )::numeric
      FROM public.orders
      WHERE lower(coalesce(orders.payment_status, orders.financial_status, '')) = 'paid'
    ) AS revenue_ytd;
END;
$$;
