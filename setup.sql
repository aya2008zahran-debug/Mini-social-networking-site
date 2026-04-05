-- إنشاء جدول المنشورات (Posts)
create table posts (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  user_name text not null,
  handle text not null,
  likes_count int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- إنشاء جدول التعليقات (Comments)
create table comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references posts(id) on delete cascade,
  content text not null,
  user_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- تفعيل الحماية (RLS) والسماح بالوصول للجميع (لغرض التجربة)
alter table posts enable row level security;
alter table comments enable row level security;

create policy "Allow all access to posts" on posts for all using (true);
create policy "Allow all access to comments" on comments for all using (true);

-- إضافة بعض البيانات التجريبية
insert into posts (content, user_name, handle) 
values ('Welcome to Orbit Social! This is a 3D Glassmorphic experience.', 'Orbit Admin', '@orbit_admin');
