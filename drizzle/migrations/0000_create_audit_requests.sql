CREATE TABLE public.audit_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254 AND position('@' in email) > 1),
  store_url text CHECK (store_url IS NULL OR char_length(store_url) <= 300),
  service text NOT NULL CHECK (char_length(service) BETWEEN 1 AND 80),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 3000)
);
CREATE INDEX audit_requests_created_at_idx ON public.audit_requests (created_at DESC);
GRANT INSERT ON public.audit_requests TO anon, authenticated;
GRANT ALL ON public.audit_requests TO service_role;
ALTER TABLE public.audit_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send an audit request" ON public.audit_requests FOR INSERT TO anon, authenticated WITH CHECK (true);