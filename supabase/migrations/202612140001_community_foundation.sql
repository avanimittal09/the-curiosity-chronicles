-- TCC Community Foundation
-- Apply this migration in the Supabase SQL Editor before enabling community writes.

create extension if not exists pgcrypto;

create table if not exists public.communities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null check (char_length(name) between 2 and 70),
  description text not null check (char_length(description) between 10 and 500),
  discipline text not null default 'Interdisciplinary',
  created_by uuid references auth.users(id) on delete set null,
  is_editorial boolean not null default false,
  visibility text not null default 'public' check (visibility in ('public', 'private')),
  created_at timestamptz not null default now()
);

create table if not exists public.community_memberships (
  id uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.communities(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'host', 'moderator')),
  notification_level text not null default 'mentions' check (notification_level in ('all', 'mentions', 'none')),
  joined_at timestamptz not null default now(),
  unique (community_id, user_id)
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  community_id uuid references public.communities(id) on delete set null,
  author_id uuid not null references auth.users(id) on delete cascade,
  post_type text not null check (post_type in ('question', 'discussion', 'discovery', 'research_update', 'collaboration', 'resource', 'poll')),
  title text not null check (char_length(title) between 4 and 180),
  body text not null check (char_length(body) between 8 and 12000),
  tags text[] not null default '{}',
  is_anonymous boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  parent_id uuid references public.community_comments(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  is_helpful boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.community_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.community_posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  target_type text not null check (target_type in ('post', 'comment', 'community')),
  target_id uuid not null,
  reason text not null check (char_length(reason) between 5 and 1000),
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create index if not exists community_posts_created_at_idx on public.community_posts(created_at desc);
create index if not exists community_posts_community_idx on public.community_posts(community_id, created_at desc);
create index if not exists community_comments_post_idx on public.community_comments(post_id, created_at);
create index if not exists community_memberships_user_idx on public.community_memberships(user_id, joined_at desc);

alter table public.communities enable row level security;
alter table public.community_memberships enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_bookmarks enable row level security;
alter table public.community_reports enable row level security;

drop policy if exists "Public communities are discoverable" on public.communities;
create policy "Public communities are discoverable" on public.communities
for select to authenticated
using (
  visibility = 'public'
  or created_by = auth.uid()
  or exists (
    select 1 from public.community_memberships m
    where m.community_id = communities.id and m.user_id = auth.uid()
  )
);

drop policy if exists "Authenticated students can create communities" on public.communities;
create policy "Authenticated students can create communities" on public.communities
for insert to authenticated
with check (created_by = auth.uid() and is_editorial = false);

drop policy if exists "Hosts and moderators can update communities" on public.communities;
create policy "Hosts and moderators can update communities" on public.communities
for update to authenticated
using (
  created_by = auth.uid()
  or exists (
    select 1 from public.community_memberships m
    where m.community_id = communities.id and m.user_id = auth.uid()
      and m.role in ('host', 'moderator')
  )
)
with check (
  created_by = auth.uid()
  or exists (
    select 1 from public.community_memberships m
    where m.community_id = communities.id and m.user_id = auth.uid()
      and m.role in ('host', 'moderator')
  )
);

drop policy if exists "Members can read their own memberships" on public.community_memberships;
create policy "Members can read their own memberships" on public.community_memberships
for select to authenticated using (user_id = auth.uid());

drop policy if exists "Students can join public communities" on public.community_memberships;
create policy "Students can join public communities" on public.community_memberships
for insert to authenticated
with check (
  user_id = auth.uid()
  and (
    role = 'member'
    or (role = 'host' and exists (
      select 1 from public.communities owned
      where owned.id = community_id and owned.created_by = auth.uid()
    ))
  )
  and exists (
    select 1 from public.communities c
    where c.id = community_id and c.visibility = 'public'
  )
);

drop policy if exists "Members can update their own preferences" on public.community_memberships;
create policy "Members can update their own preferences" on public.community_memberships
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid() and role = 'member');

drop policy if exists "Members can leave communities" on public.community_memberships;
create policy "Members can leave communities" on public.community_memberships
for delete to authenticated using (user_id = auth.uid());

drop policy if exists "Public community posts are readable" on public.community_posts;
create policy "Public community posts are readable" on public.community_posts
for select to authenticated
using (
  community_id is null
  or exists (
    select 1 from public.communities c
    where c.id = community_id and (
      c.visibility = 'public'
      or exists (
        select 1 from public.community_memberships m
        where m.community_id = c.id and m.user_id = auth.uid()
      )
    )
  )
);

drop policy if exists "Members can publish community posts" on public.community_posts;
create policy "Members can publish community posts" on public.community_posts
for insert to authenticated
with check (
  author_id = auth.uid()
  and (
    community_id is null
    or exists (
      select 1 from public.community_memberships m
      where m.community_id = community_posts.community_id and m.user_id = auth.uid()
    )
  )
);

drop policy if exists "Authors can edit their posts" on public.community_posts;
create policy "Authors can edit their posts" on public.community_posts
for update to authenticated
using (author_id = auth.uid())
with check (author_id = auth.uid());

drop policy if exists "Authors can delete their posts" on public.community_posts;
create policy "Authors can delete their posts" on public.community_posts
for delete to authenticated using (author_id = auth.uid());

drop policy if exists "Comments are readable with their discussions" on public.community_comments;
create policy "Comments are readable with their discussions" on public.community_comments
for select to authenticated
using (exists (
  select 1 from public.community_posts p where p.id = post_id
));

drop policy if exists "Students can comment on readable discussions" on public.community_comments;
create policy "Students can comment on readable discussions" on public.community_comments
for insert to authenticated
with check (
  author_id = auth.uid()
  and exists (select 1 from public.community_posts p where p.id = post_id)
);

drop policy if exists "Authors can edit their comments" on public.community_comments;
create policy "Authors can edit their comments" on public.community_comments
for update to authenticated
using (author_id = auth.uid()) with check (author_id = auth.uid());

drop policy if exists "Authors can delete their comments" on public.community_comments;
create policy "Authors can delete their comments" on public.community_comments
for delete to authenticated using (author_id = auth.uid());

drop policy if exists "Users manage their own bookmarks" on public.community_bookmarks;
create policy "Users manage their own bookmarks" on public.community_bookmarks
for all to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists "Users can submit reports" on public.community_reports;
create policy "Users can submit reports" on public.community_reports
for insert to authenticated
with check (reporter_id = auth.uid());

drop policy if exists "Reporters can see their own reports" on public.community_reports;
create policy "Reporters can see their own reports" on public.community_reports
for select to authenticated
using (reporter_id = auth.uid());

-- These are starter spaces, not claims of existing membership or activity.
insert into public.communities (slug, name, description, discipline, is_editorial)
values
  ('neuroscience-circle', 'Neuroscience Circle', 'For questions about the brain, memory, behaviour, cognition and everything in between.', 'Neuroscience', true),
  ('ai-and-society', 'AI & Society', 'Explore the technical, social, philosophical and ethical questions surrounding artificial intelligence.', 'Artificial Intelligence', true),
  ('climate-futures', 'Climate Futures', 'A space for climate science, adaptation, energy, ecosystems and possible futures.', 'Climate science', true),
  ('independent-researchers', 'Independent Researchers', 'A welcoming space for students learning how to ask, investigate and communicate their own questions.', 'Research methods', true),
  ('physics-unbound', 'Physics, Unbound', 'From fundamental physics to materials, astronomy and the strange things in between.', 'Physics', true),
  ('psychology-circle', 'Psychology Circle', 'Discuss human behaviour, decision-making, development and the science of the mind.', 'Psychology', true),
  ('biology-lab-notes', 'Biology Lab Notes', 'Share questions and resources across molecular biology, ecology, evolution and biotechnology.', 'Biology', true),
  ('maths-and-music', 'Maths × Music', 'Find unexpected connections between mathematical structures, sound, rhythm and creative practice.', 'Interdisciplinary', true)
on conflict (slug) do nothing;
