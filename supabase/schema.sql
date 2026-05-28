-- ============================================================
-- DotlyAgents — Supabase Schema v1.0
-- Run in SQL Editor after resetting the project
-- ============================================================

-- ── Extensions ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_cron";     -- for scheduled agent jobs (enable in Dashboard first)
CREATE EXTENSION IF NOT EXISTS "vector";       -- for RAG / embeddings (enable in Dashboard first)

-- ── USERS & ORGS ────────────────────────────────────────────

-- Extends Supabase auth.users (auth is handled by Supabase Auth, not here)
CREATE TABLE public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  business_name TEXT,
  country       TEXT DEFAULT 'CR',
  currency      TEXT DEFAULT 'USD',
  plan          TEXT DEFAULT 'free' CHECK (plan IN ('free', 'starter', 'pro', 'elite')),
  dotly_email   TEXT,                -- dot-ly.com CRM integration
  dotly_password_hash TEXT,          -- stored encrypted, never plaintext
  onboarded_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own profile" ON public.profiles
  FOR ALL USING (auth.uid() = id);

-- ── AGENTS ──────────────────────────────────────────────────

CREATE TABLE public.agent_definitions (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug        TEXT UNIQUE NOT NULL,   -- 'strategy_weekly', 'cfo_alert', etc.
  name        TEXT NOT NULL,
  description TEXT,
  category    TEXT CHECK (category IN ('research','content','sales','finance','operations','whatsapp')),
  is_system   BOOLEAN DEFAULT true,   -- system agents vs user-created
  config      JSONB DEFAULT '{}',     -- default config template
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- User-level agent config (overrides defaults per user)
CREATE TABLE public.agent_configs (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  agent_slug    TEXT NOT NULL REFERENCES public.agent_definitions(slug),
  enabled       BOOLEAN DEFAULT true,
  schedule_cron TEXT,                 -- e.g. '0 8 * * 1' = Monday 8am
  config        JSONB DEFAULT '{}',   -- user overrides
  UNIQUE (user_id, agent_slug)
);

ALTER TABLE public.agent_configs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own agent configs" ON public.agent_configs
  FOR ALL USING (auth.uid() = user_id);

-- ── AGENT RUNS (job history) ─────────────────────────────────

CREATE TABLE public.agent_runs (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  agent_slug    TEXT NOT NULL,
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending','running','completed','failed','cancelled')),
  triggered_by  TEXT DEFAULT 'manual' CHECK (triggered_by IN ('manual','schedule','webhook','agent')),
  input         JSONB,
  output        JSONB,
  error_message TEXT,
  tokens_used   INTEGER,
  duration_ms   INTEGER,
  started_at    TIMESTAMPTZ,
  completed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_agent_runs_user ON public.agent_runs(user_id, created_at DESC);
CREATE INDEX idx_agent_runs_status ON public.agent_runs(status) WHERE status IN ('pending','running');

ALTER TABLE public.agent_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own runs" ON public.agent_runs
  FOR ALL USING (auth.uid() = user_id);

-- ── CONTENT PIECES ──────────────────────────────────────────

CREATE TABLE public.content_pieces (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  agent_run_id  UUID REFERENCES public.agent_runs(id),
  platform      TEXT CHECK (platform IN ('linkedin','instagram','tiktok','twitter','email','blog','whatsapp')),
  content_type  TEXT DEFAULT 'post' CHECK (content_type IN ('post','story','reel','email','script','thread')),
  title         TEXT,
  body          TEXT NOT NULL,
  media_prompt  TEXT,                  -- prompt used for Higgsfield/FLUX image gen
  media_url     TEXT,                  -- generated image/video URL
  status        TEXT DEFAULT 'draft' CHECK (status IN ('draft','approved','scheduled','published','archived')),
  scheduled_for TIMESTAMPTZ,
  published_at  TIMESTAMPTZ,
  tags          TEXT[] DEFAULT '{}',
  metadata      JSONB DEFAULT '{}',    -- platform-specific extras (hashtags, mentions, etc.)
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_content_user_status ON public.content_pieces(user_id, status, created_at DESC);
CREATE INDEX idx_content_scheduled ON public.content_pieces(scheduled_for) WHERE status = 'scheduled';

ALTER TABLE public.content_pieces ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own content" ON public.content_pieces
  FOR ALL USING (auth.uid() = user_id);

-- ── STRATEGY ────────────────────────────────────────────────

CREATE TABLE public.weekly_strategies (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  week_start    DATE NOT NULL,
  priorities    TEXT[],
  key_insights  TEXT[],
  content_plan  JSONB,               -- array of {platform, type, topic, hook}
  raw_output    TEXT,                -- full LLM response
  agent_run_id  UUID REFERENCES public.agent_runs(id),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, week_start)
);

ALTER TABLE public.weekly_strategies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own strategies" ON public.weekly_strategies
  FOR ALL USING (auth.uid() = user_id);

-- ── WHATSAPP ────────────────────────────────────────────────

CREATE TABLE public.whatsapp_sessions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  channel       TEXT NOT NULL CHECK (channel IN ('founder','clients')),
  phone_number  TEXT,
  status        TEXT DEFAULT 'disconnected' CHECK (status IN ('connected','disconnected','qr_pending')),
  qr_code       TEXT,
  last_seen_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, channel)
);

CREATE TABLE public.whatsapp_messages (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  session_id    UUID REFERENCES public.whatsapp_sessions(id),
  from_number   TEXT NOT NULL,
  to_number     TEXT NOT NULL,
  direction     TEXT NOT NULL CHECK (direction IN ('inbound','outbound')),
  body          TEXT,
  media_url     TEXT,
  is_bot        BOOLEAN DEFAULT false,
  tokens_used   INTEGER,
  whatsapp_msg_id TEXT,
  received_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_wa_messages_user ON public.whatsapp_messages(user_id, received_at DESC);
CREATE INDEX idx_wa_messages_from ON public.whatsapp_messages(from_number, received_at DESC);

ALTER TABLE public.whatsapp_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own WA sessions" ON public.whatsapp_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users see own WA messages" ON public.whatsapp_messages FOR ALL USING (auth.uid() = user_id);

-- ── MEETINGS ────────────────────────────────────────────────

CREATE TABLE public.meetings (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title           TEXT,
  participants    TEXT[],
  transcript      TEXT,
  summary         TEXT,
  decisions       TEXT[],
  action_items    JSONB,              -- [{task, owner, deadline}]
  followup_email  TEXT,
  agent_run_id    UUID REFERENCES public.agent_runs(id),
  meeting_date    DATE DEFAULT CURRENT_DATE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own meetings" ON public.meetings FOR ALL USING (auth.uid() = user_id);

-- ── BILLING / USAGE ─────────────────────────────────────────

CREATE TABLE public.billing_events (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_type    TEXT NOT NULL CHECK (event_type IN ('subscription_start','subscription_cancel','upgrade','downgrade','payment_success','payment_failed')),
  plan_from     TEXT,
  plan_to       TEXT,
  amount_cents  INTEGER,
  currency      TEXT DEFAULT 'USD',
  stripe_event_id TEXT UNIQUE,
  metadata      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.usage_logs (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  month         DATE NOT NULL,        -- first day of month
  agent_runs    INTEGER DEFAULT 0,
  tokens_used   INTEGER DEFAULT 0,
  content_pieces INTEGER DEFAULT 0,
  wa_messages   INTEGER DEFAULT 0,
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, month)
);

ALTER TABLE public.billing_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own billing" ON public.billing_events FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users see own usage" ON public.usage_logs FOR ALL USING (auth.uid() = user_id);

-- ── SEED: Default agent definitions ─────────────────────────

INSERT INTO public.agent_definitions (slug, name, description, category) VALUES
  ('market_research',      'Market Research',       'Analiza competencia y tendencias del mercado',           'research'),
  ('competitor_intel',     'Competitor Intel',      'Monitorea competidores y detecta oportunidades',         'research'),
  ('customer_insights',    'Customer Insights',     'Extrae insights de clientes y reseñas',                  'research'),
  ('trend_detector',       'Trend Detector',        'Identifica tendencias virales en tu industria',          'research'),
  ('seo_researcher',       'SEO Researcher',        'Investiga palabras clave y oportunidades SEO',           'research'),
  ('content_calendar',     'Content Calendar',      'Planifica contenido semanal por plataforma',             'content'),
  ('copywriter',           'AI Copywriter',         'Genera copies persuasivos para posts y ads',             'content'),
  ('video_scriptwriter',   'Video Scriptwriter',    'Escribe guiones para TikTok, Reels y YouTube',          'content'),
  ('email_marketer',       'Email Marketer',        'Diseña secuencias de email marketing',                   'content'),
  ('visual_generator',     'Visual Generator',      'Genera imágenes y videos con Higgsfield AI',             'content'),
  ('lead_qualifier',       'Lead Qualifier',        'Califica leads automáticamente por criterios',           'sales'),
  ('followup_bot',         'Follow-up Bot',         'Envía seguimientos personalizados a prospectos',         'sales'),
  ('proposal_writer',      'Proposal Writer',       'Genera propuestas comerciales profesionales',            'sales'),
  ('meeting_analyzer',     'Meeting Analyzer',      'Analiza transcripciones y extrae action items',          'sales'),
  ('pipeline_tracker',     'Pipeline Tracker',      'Monitorea el estado del pipeline de ventas',             'sales'),
  ('cfo_agent',            'CFO Agent',             'Analiza finanzas y genera alertas de flujo de caja',     'finance'),
  ('invoice_chaser',       'Invoice Chaser',        'Persigue facturas vencidas automáticamente',             'finance'),
  ('expense_tracker',      'Expense Tracker',       'Categoriza y analiza gastos del negocio',                'finance'),
  ('cash_flow_forecast',   'Cash Flow Forecast',    'Proyecta flujo de caja para los próximos 90 días',       'finance'),
  ('strategy_weekly',      'Estrategia Semanal',    'Genera el plan estratégico semanal del negocio',         'operations'),
  ('ops_monitor',          'Ops Monitor',           'Monitorea KPIs operativos en tiempo real',               'operations'),
  ('hr_assistant',         'HR Assistant',          'Gestiona tareas de RRHH y payroll',                      'operations'),
  ('task_orchestrator',    'Task Orchestrator',     'Coordina tareas entre múltiples agentes',                'operations'),
  ('whatsapp_founder_bot', 'WhatsApp Founder Bot',  'Tu co-piloto IA disponible 24/7 por WhatsApp',          'whatsapp'),
  ('whatsapp_client_bot',  'WhatsApp Client Bot',   'Atiende clientes automáticamente por WhatsApp',          'whatsapp');

-- ── Triggers: auto-update updated_at ────────────────────────

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated_at      BEFORE UPDATE ON public.profiles      FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_content_updated_at       BEFORE UPDATE ON public.content_pieces FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── Trigger: auto-create profile on signup ───────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
