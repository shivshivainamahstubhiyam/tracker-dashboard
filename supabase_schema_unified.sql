-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Unified Notifications Table
create table public.notifications (
    id uuid default uuid_generate_v4() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    message text not null,
    type text check (type in ('info', 'success', 'warning', 'error')) default 'info',
    read boolean default false,
    source text not null check (source in ('youtube', 'news', 'linkedin', 'system')),
    link text
);

-- YouTube Tables
create table public.youtube_channels (
    id text primary key, -- YouTube Channel ID (e.g., UC...)
    name text not null,
    url text not null,
    thumbnail text,
    subscribers text,
    video_count integer default 0,
    added_at timestamp with time zone default timezone('utc'::text, now()) not null,
    last_checked timestamp with time zone
);

create table public.youtube_videos (
    id text primary key, -- YouTube Video ID
    channel_id text references public.youtube_channels(id) on delete cascade,
    title text not null,
    description text,
    thumbnail text,
    url text not null,
    published_at timestamp with time zone not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- News Tracker Tables
create table public.news_articles (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    description text,
    link text not null,
    source text not null,
    keyword text not null,
    relevance_score integer,
    image_url text,
    published_at timestamp with time zone,
    tracked_at timestamp with time zone default timezone('utc'::text, now()) not null,
    is_read boolean default false,
    is_favorited boolean default false
);

create table public.news_keywords (
    id uuid default uuid_generate_v4() primary key,
    keyword text not null unique,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    is_active boolean default true
);

-- LinkedIn Tracker Tables
create table public.linkedin_accounts (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    url text not null,
    type text check (type in ('profile', 'company')) default 'profile',
    is_active boolean default true,
    last_checked timestamp with time zone,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.linkedin_posts (
    id uuid default uuid_generate_v4() primary key,
    account_id uuid references public.linkedin_accounts(id) on delete cascade,
    content text,
    url text, -- Link to the post
    published_date text, -- Often relative strings like "2h ago", better to parse if possible but text is safe (or timestamp if parsed)
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) - Optional: Enable if you need authentication
-- alter table public.notifications enable row level security;
-- alter table public.youtube_channels enable row level security;
-- ... (repeat for all tables)

-- Indexes for performance
create index idx_notifications_read on public.notifications(read);
create index idx_news_tracked_at on public.news_articles(tracked_at desc);
create index idx_youtube_videos_published_at on public.youtube_videos(published_at desc);
