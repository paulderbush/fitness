-- Run this once in the Supabase project's SQL editor (Dashboard → SQL Editor → New query).
-- Tracks each user's subscription status, written only by the Stripe webhook
-- (via the service role key, which bypasses Row Level Security below).

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text,
  -- The subscription's current recurring price (ignores the one-time trial
  -- fee line item) - lets the account page show/highlight the member's
  -- plan (monthly/6month/annual) and api/change-plan.js swap it.
  stripe_price_id text,
  status text not null default 'none',
  cancel_at_period_end boolean not null default false,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

-- Users may read their own subscription row (used by the dashboard).
-- No insert/update/delete policy is defined for regular users — only the
-- service role key (used server-side in /api/stripe-webhook.js) can write.
create policy "Users can read their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

-- Live-chat widget (coach support, program.html only). See api/chat-send
-- (actually a Supabase Edge Function - see supabase/functions/chat-send)
-- for how visitor messages get written, and chat.js for the widget itself.

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  session_id uuid not null,
  sender text not null check (sender in ('visitor','agent')),
  text text not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_session_id_created_at_idx
  on public.chat_messages (session_id, created_at);

alter table public.chat_messages enable row level security;

-- Anonymous visitors read only the thread whose session_id they already
-- hold (a random UUID kept in their browser's localStorage) - there is no
-- Supabase Auth identity for them to scope this to more strictly. Writes
-- are not exposed to anon at all; the chat-send Edge Function inserts
-- visitor messages with the service role key, which bypasses RLS, and the
-- operator inserts agent replies the same way (Table Editor, for now).
create policy "Anyone can read chat messages"
  on public.chat_messages for select
  to anon, authenticated
  using (true);

-- Let Supabase Realtime stream INSERTs on this table to subscribed clients.
alter publication supabase_realtime add table public.chat_messages;

-- Maps each chat widget session to its Telegram forum topic (see
-- supabase/functions/chat-send and supabase/functions/chat-telegram-webhook),
-- so operator replies posted in that topic route back to the right visitor.
create table if not exists public.chat_sessions (
  session_id uuid primary key,
  telegram_thread_id bigint,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists chat_sessions_telegram_thread_id_idx
  on public.chat_sessions (telegram_thread_id);

-- A signed-in visitor always has exactly one session, looked up by user_id
-- (see supabase/functions/_shared/resolve-chat-session.ts), so their chat
-- history follows them across devices/browsers instead of staying stuck in
-- whichever browser's localStorage first generated a session_id.
create unique index if not exists chat_sessions_user_id_idx
  on public.chat_sessions (user_id)
  where user_id is not null;

alter table public.chat_sessions enable row level security;
-- No policies: only the service role key (chat-send, chat-session and the
-- Telegram webhook, all server-side) ever reads or writes this table.
