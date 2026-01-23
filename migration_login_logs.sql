-- MIGRATION: Login Logs (Run in Supabase SQL Editor)

CREATE TABLE public.login_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    company_id UUID REFERENCES public.companies(id),
    login_time TIMESTAMPTZ DEFAULT NOW(),
    success BOOLEAN DEFAULT true,
    method TEXT DEFAULT 'whatsapp',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.login_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Company access logs" ON public.login_logs
    FOR SELECT USING (company_id = get_user_company_id());
