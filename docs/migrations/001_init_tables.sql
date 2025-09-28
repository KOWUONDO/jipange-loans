
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(30) UNIQUE NOT NULL,
  national_id VARCHAR(100),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS loans (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  amount_requested NUMERIC(12,2) NOT NULL,
  amount_approved NUMERIC(12,2),
  interest_rate NUMERIC(5,2) NOT NULL DEFAULT 25.00,
  total_repayable NUMERIC(12,2),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  term_months INTEGER NOT NULL,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  approved_at TIMESTAMP WITH TIME ZONE,
  due_date TIMESTAMP WITH TIME ZONE,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS repayments (
  id SERIAL PRIMARY KEY,
  loan_id INTEGER REFERENCES loans(id) ON DELETE CASCADE,
  amount_paid NUMERIC(12,2),
  payment_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  method VARCHAR(50),
  transaction_ref VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  channel VARCHAR(20),
  message TEXT,
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
