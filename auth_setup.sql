-- إنشاء جدول الملفات الشخصية (Profiles)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  views_count int default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- تحديث جدول المنشورات ليرتبط بالمستخدم
alter table posts add column author_id uuid references profiles(id) on delete cascade;

-- وظيفة (Trigger) لإنشاء ملف شخصي تلقائياً عند تسجيل مستخدم جديد
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- إعدادات الأمان للملفات الشخصية (RLS)
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can update their own profiles"
  on profiles for update
  using (auth.uid() = id);

-- وظيفة لزيادة عدد المشاهدات
create function increment_profile_views(profile_id uuid)
returns void as $$
begin
  update profiles
  set views_count = views_count + 1
  where id = profile_id;
end;
$$ language plpgsql security definer;
