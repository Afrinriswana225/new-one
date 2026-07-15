-- ============================================================
-- PORTFOLIO DATABASE SCHEMA
-- Run this in the Supabase SQL Editor (project > SQL Editor)
-- ============================================================

-- Enable pgcrypto for gen_random_uuid() if not already enabled
create extension if not exists pgcrypto;

-- ============================================================
-- TABLE: profile
-- Stores personal / hero information. Expected to have 1 row.
-- ============================================================
create table if not exists public.profile (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  role          text not null,
  titles        text[] not null default '{}',
  bio           text not null default '',
  resume_url    text not null default '/resume.pdf',
  email         text not null default '',
  location      text not null default '',
  updated_at    timestamptz not null default now()
);

-- ============================================================
-- TABLE: stats
-- Animated counter items shown in the About section.
-- ============================================================
create table if not exists public.stats (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  value      integer not null default 0,
  suffix     text not null default '',
  sort_order integer not null default 0
);

-- ============================================================
-- TABLE: socials
-- Social / contact link items.
-- ============================================================
create table if not exists public.socials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  url        text not null,
  icon       text not null,
  sort_order integer not null default 0
);

-- ============================================================
-- TABLE: skill_groups
-- Groups like "Frontend", "Programming", "Tools".
-- ============================================================
create table if not exists public.skill_groups (
  id         uuid primary key default gen_random_uuid(),
  group_name text not null,
  sort_order integer not null default 0
);

-- ============================================================
-- TABLE: skills
-- Individual skills that belong to a skill_group.
-- ============================================================
create table if not exists public.skills (
  id             uuid primary key default gen_random_uuid(),
  skill_group_id uuid not null references public.skill_groups (id) on delete cascade,
  name           text not null,
  level          integer not null default 0 check (level between 0 and 100),
  sort_order     integer not null default 0
);

-- ============================================================
-- TABLE: orbit_icons
-- Icon labels rendered in the 3D SkillsRing / mobile fallback.
-- ============================================================
create table if not exists public.orbit_icons (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  sort_order integer not null default 0
);

-- ============================================================
-- TABLE: projects
-- Portfolio projects with nested case study stored as JSONB.
-- ============================================================
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text not null default '',
  image_url   text,
  tags        text[] not null default '{}',
  live_url    text not null default '',
  github_url  text not null default '',
  case_study  jsonb,
  sort_order  integer not null default 0
);

-- ============================================================
-- TABLE: experience
-- Work / internship timeline items.
-- ============================================================
create table if not exists public.experience (
  id          uuid primary key default gen_random_uuid(),
  date_label  text not null,
  role        text not null,
  company     text not null,
  description text not null default '',
  sort_order  integer not null default 0
);

-- ============================================================
-- TABLE: contact_messages
-- Messages submitted via the contact form.
-- ============================================================
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
alter table public.profile           enable row level security;
alter table public.stats             enable row level security;
alter table public.socials           enable row level security;
alter table public.skill_groups      enable row level security;
alter table public.skills            enable row level security;
alter table public.orbit_icons       enable row level security;
alter table public.projects          enable row level security;
alter table public.experience        enable row level security;
alter table public.contact_messages  enable row level security;

-- Public read access for portfolio content tables
create policy "Public can read profile"
  on public.profile for select using (true);

create policy "Public can read stats"
  on public.stats for select using (true);

create policy "Public can read socials"
  on public.socials for select using (true);

create policy "Public can read skill_groups"
  on public.skill_groups for select using (true);

create policy "Public can read skills"
  on public.skills for select using (true);

create policy "Public can read orbit_icons"
  on public.orbit_icons for select using (true);

create policy "Public can read projects"
  on public.projects for select using (true);

create policy "Public can read experience"
  on public.experience for select using (true);

-- Contact messages: anyone can INSERT (submit form), but NOT read
create policy "Anyone can submit contact message"
  on public.contact_messages for insert with check (true);

-- Only authenticated users (you as admin) can read messages
create policy "Authenticated can read contact messages"
  on public.contact_messages for select using (auth.role() = 'authenticated');

-- ============================================================
-- INDEXES for performance
-- ============================================================
create index if not exists idx_stats_sort        on public.stats (sort_order);
create index if not exists idx_socials_sort       on public.socials (sort_order);
create index if not exists idx_skill_groups_sort  on public.skill_groups (sort_order);
create index if not exists idx_skills_group       on public.skills (skill_group_id);
create index if not exists idx_skills_sort        on public.skills (sort_order);
create index if not exists idx_orbit_icons_sort   on public.orbit_icons (sort_order);
create index if not exists idx_projects_sort      on public.projects (sort_order);
create index if not exists idx_experience_sort    on public.experience (sort_order);
create index if not exists idx_messages_created   on public.contact_messages (created_at desc);
