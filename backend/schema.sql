CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
  price_bdt INTEGER NOT NULL CHECK (price_bdt > 0),
  created_at TEXT NOT NULL,
  expires_at TEXT,
  token_hash TEXT UNIQUE,
  used_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
