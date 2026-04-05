-- 1. إنشاء جدول الملفات الشخصية إذا لم يكن موجوداً
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  views_count int default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. التأكد من وجود حقل author_id في جدول المنشورات
do $$ 
begin 
  if not exists (select 1 from information_schema.columns where table_name='posts' and column_name='author_id') then
    alter table public.posts add column author_id uuid references public.profiles(id) on delete cascade;
  end if;
end $$;

-- 3. تفعيل الحماية (RLS)
alter table public.profiles enable row level security;

-- 4. إزالة السياسات القديمة منعاً للتكرار وإنشاؤها من جديد
drop policy if exists "Public profiles are viewable by everyone" on public.profiles;
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);

drop policy if exists "Users can update their own profiles" on public.profiles;
create policy "Users can update their own profiles" on public.profiles for update using (auth.uid() = id);

-- 5. تحديث وظيفة (Trigger) مع منع الخطأ
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- إزالة الـ Trigger القديم وإنشاؤه من جديد
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. تحديث وظيفة زيادة المشاهدات
create or replace function increment_profile_views(profile_id uuid)
returns void as $$
begin
  update public.profiles
  set views_count = views_count + 1
  where id = profile_id;
end;
$$ language plpgsql security definer;
