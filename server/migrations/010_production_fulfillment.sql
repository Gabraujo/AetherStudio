ALTER TABLE orders
  DROP CONSTRAINT IF EXISTS orders_fulfillment_status_check,
  ADD CONSTRAINT orders_fulfillment_status_check CHECK (fulfillment_status IN (
    'not_paid', 'production', 'processing', 'shipped', 'delivered'
  ));

UPDATE orders
SET fulfillment_status = 'production', updated_at = NOW()
WHERE fulfillment_status = 'not_paid'
  AND payment_status = 'approved'
  AND status IN ('paid', 'paid_after_expiry');
