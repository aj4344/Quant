-- 001_init.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  domain text not null,
  topic text not null,
  format text not null,
  difficulty text not null,
  tier text,
  trap_tag text not null,
  stem text not null,
  figure jsonb,
  quantity_a text,
  quantity_b text,
  choices jsonb,
  correct_answer jsonb not null,
  answer_format_note text,
  explanation jsonb not null,
  scenario_tag text,
  numbers_used jsonb,
  verified boolean not null default false
);

create index if not exists idx_questions_topic_created on questions(topic, created_at desc);

create table if not exists sets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  mode text not null,
  topics text[],
  time_limit_seconds int,
  status text not null default 'in_progress',
  question_ids uuid[] not null
);

create table if not exists attempts (
  id uuid primary key default gen_random_uuid(),
  set_id uuid references sets(id),
  question_id uuid references questions(id),
  user_answer jsonb,
  is_correct boolean,
  time_spent_seconds int,
  flagged boolean default false,
  attempted_at timestamptz default now()
);
