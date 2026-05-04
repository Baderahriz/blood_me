-- ============================================================
--  Blood Me — Supabase PostgreSQL Schema
--  Generated: April 19, 2026
-- ============================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "postgis";   -- for geolocation queries

-- ============================================================
--  USERS
-- ============================================================
create table public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text,
  email         text unique not null,
  blood_type    text check (blood_type in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  city          text,
  country       text default 'MA',          -- ISO code, default Morocco
  phone         text,
  avatar_url    text,
  is_donor      boolean default false,
  available     boolean default true,        -- donor availability toggle
  points        integer default 0,
  level         integer default 1,
  streak        integer default 0,
  last_donation_date  date,
  next_eligible_date  date,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- RLS
alter table public.users enable row level security;
create policy "Users can view own profile"   on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);


-- ============================================================
--  DONATION CENTERS
-- ============================================================
create table public.donation_centers (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  name_ar       text,
  address       text,
  address_ar    text,
  city          text,
  city_ar       text,
  country       text default 'MA',
  phone         text,
  hours         text,
  hours_ar      text,
  rating        numeric(2,1) default 4.5,
  location      geography(Point, 4326),     -- PostGIS lat/lng
  is_active     boolean default true,
  created_at    timestamptz default now()
);

alter table public.donation_centers enable row level security;
create policy "Anyone can view centers" on public.donation_centers for select using (true);
create policy "Admins can manage centers" on public.donation_centers for all using (auth.role() = 'service_role');


-- ============================================================
--  BLOOD INVENTORY (urgent needs per center)
-- ============================================================
create table public.blood_inventory (
  id            uuid primary key default uuid_generate_v4(),
  center_id     uuid references public.donation_centers(id) on delete cascade,
  blood_type    text not null check (blood_type in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  status        text default 'normal' check (status in ('normal','low','critical')),
  is_urgent     boolean default false,
  updated_at    timestamptz default now(),
  unique(center_id, blood_type)
);

alter table public.blood_inventory enable row level security;
create policy "Anyone can view inventory" on public.blood_inventory for select using (true);


-- ============================================================
--  APPOINTMENTS
-- ============================================================
create table public.appointments (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid references public.users(id) on delete cascade,
  center_id     uuid references public.donation_centers(id) on delete cascade,
  date          date not null,
  time          text not null,               -- e.g. '10:00 AM'
  blood_type    text,
  status        text default 'pending'
                  check (status in ('pending','confirmed','completed','cancelled')),
  reminder_sent boolean default false,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

alter table public.appointments enable row level security;
create policy "Users can view own appointments"   on public.appointments for select using (auth.uid() = user_id);
create policy "Users can create appointments"     on public.appointments for insert with check (auth.uid() = user_id);
create policy "Users can cancel own appointments" on public.appointments for update using (auth.uid() = user_id);


-- ============================================================
--  DONATIONS (confirmed, completed donations)
-- ============================================================
create table public.donations (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid references public.users(id) on delete cascade,
  center_id     uuid references public.donation_centers(id),
  appointment_id uuid references public.appointments(id),
  date          date not null,
  type          text default 'Whole Blood'
                  check (type in ('Whole Blood','Platelets','Plasma','Double Red Cells')),
  type_ar       text,
  points_awarded integer default 100,
  created_at    timestamptz default now()
);

alter table public.donations enable row level security;
create policy "Users can view own donations" on public.donations for select using (auth.uid() = user_id);


-- ============================================================
--  ACHIEVEMENTS (master list)
-- ============================================================
create table public.achievements (
  id            uuid primary key default uuid_generate_v4(),
  slug          text unique not null,        -- e.g. 'first-drop'
  icon          text,                        -- emoji
  name          text not null,
  name_ar       text,
  description   text,
  description_ar text,
  category      text check (category in ('donations','streak','points','special')),
  requirement   integer not null,            -- threshold value
  points_reward integer default 0,
  created_at    timestamptz default now()
);

alter table public.achievements enable row level security;
create policy "Anyone can view achievements" on public.achievements for select using (true);


-- ============================================================
--  USER ACHIEVEMENTS (unlocked)
-- ============================================================
create table public.user_achievements (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid references public.users(id) on delete cascade,
  achievement_id uuid references public.achievements(id) on delete cascade,
  unlocked_at    timestamptz default now(),
  unique(user_id, achievement_id)
);

alter table public.user_achievements enable row level security;
create policy "Users can view own achievements" on public.user_achievements for select using (auth.uid() = user_id);


-- ============================================================
--  NOTIFICATIONS LOG
-- ============================================================
create table public.notifications (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid references public.users(id) on delete cascade,
  type          text check (type in ('appointment_reminder','achievement_unlocked','donation_confirmed','urgent_need')),
  title         text,
  body          text,
  is_read       boolean default false,
  sent_at       timestamptz default now()
);

alter table public.notifications enable row level security;
create policy "Users can view own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users can mark own notifications read" on public.notifications for update using (auth.uid() = user_id);


-- ============================================================
--  FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_users_updated_at        before update on public.users        for each row execute function update_updated_at();
create trigger trg_appointments_updated_at before update on public.appointments for each row execute function update_updated_at();

-- Award points + update streak when donation is confirmed
create or replace function handle_donation_confirmed()
returns trigger language plpgsql security definer as $$
declare
  v_user record;
  v_days_since integer;
begin
  select * into v_user from public.users where id = new.user_id;

  -- Calculate streak
  if v_user.last_donation_date is not null then
    v_days_since := new.date - v_user.last_donation_date;
    if v_days_since <= 90 then
      -- within eligibility window, streak continues
    else
      -- streak broken
    end if;
  end if;

  -- Update user stats
  update public.users set
    points             = points + new.points_awarded,
    level              = floor((points + new.points_awarded) / 1000) + 1,
    last_donation_date = new.date,
    next_eligible_date = new.date + interval '56 days',  -- 8 weeks minimum
    streak             = streak + 1,
    updated_at         = now()
  where id = new.user_id;

  return new;
end;
$$;

create trigger trg_donation_confirmed
  after insert on public.donations
  for each row execute function handle_donation_confirmed();

-- Create user profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger trg_new_user
  after insert on auth.users
  for each row execute function handle_new_user();


-- ============================================================
--  SEED DATA — Donation Centers
-- ============================================================
insert into public.donation_centers (name, name_ar, address, address_ar, city, city_ar, phone, hours, hours_ar, rating) values
  ('Central Blood Bank',              'بنك الدم المركزي',              '123 Main Street',  '123 شارع الرئيسي', 'Casablanca', 'الدار البيضاء', '(555) 123-4567', 'Mon–Sat: 8AM–6PM', 'الإثنين–السبت: 8ص–6م', 4.8),
  ('Community Health Center',         'مركز صحة المجتمع',              '456 Oak Avenue',   '456 شارع أوك',     'Rabat',      'الرباط',         '(555) 234-5678', 'Mon–Fri: 9AM–5PM', 'الإثنين–الجمعة: 9ص–5م', 4.6),
  ('Memorial Hospital Blood Center',  'مركز دم المستشفى التذكاري',     '789 Park Place',   '789 بلاس بارك',    'Marrakech',  'مراكش',          '(555) 345-6789', 'Mon–Sun: 7AM–9PM', 'يومياً: 7ص–9م', 4.9),
  ('City Medical Donation Center',    'مركز التبرع الطبي بالمدينة',    '321 Broadway',     '321 برودواي',      'Fes',        'فاس',            '(555) 456-7890', 'Mon–Sat: 8AM–7PM', 'الإثنين–السبت: 8ص–7م', 4.7),
  ('Riverside Blood Services',        'خدمات دم ريفرسايد',             '654 River Road',   '654 طريق النهر',   'Tangier',    'طنجة',           '(555) 567-8901', 'Tue–Sat: 9AM–6PM', 'الثلاثاء–السبت: 9ص–6م', 4.5),
  ('Healthcare Plus Blood Bank',      'بنك دم هيلثكير بلس',           '987 Madison Ave',  '987 شارع ماديسون', 'Agadir',     'أكادير',         '(555) 678-9012', 'Mon–Fri: 8AM–8PM', 'الإثنين–الجمعة: 8ص–8م', 4.8);


-- ============================================================
--  SEED DATA — Achievements
-- ============================================================
insert into public.achievements (slug, icon, name, name_ar, description, description_ar, category, requirement, points_reward) values
  ('first-drop',      '🎯', 'First Drop',       'أول قطرة',          'Complete your first donation',     'أتمم أول تبرع بالدم',      'donations', 1,    100),
  ('helping-hand',    '🤝', 'Helping Hand',     'يد مساعدة',         'Donate blood 3 times',             'تبرع 3 مرات',              'donations', 3,    200),
  ('regular-hero',    '⭐', 'Regular Hero',     'بطل منتظم',         'Complete 5 donations',             'أتمم 5 تبرعات',            'donations', 5,    300),
  ('diamond-donor',   '💎', 'Diamond Donor',    'متبرع ماسي',        'Donate 10 times',                  'تبرع 10 مرات',             'donations', 10,   500),
  ('life-saver',      '👑', 'Life Saver',       'منقذ أرواح',        'Complete 20 donations',            'أتمم 20 تبرعاً',           'donations', 20,   1000),
  ('legend',          '🏆', 'Legend',           'أسطورة',            'Reach 50 donations',               'بلّغ 50 تبرعاً',           'donations', 50,   2500),
  ('on-fire',         '🔥', 'On Fire',          'متقد',              '7-day streak',                     '7 أيام متتالية',           'streak',    7,    150),
  ('unstoppable',     '⚡', 'Unstoppable',      'لا يُوقف',          '30-day streak',                    '30 يوماً متتالياً',        'streak',    30,   500),
  ('streak-legend',   '🌟', 'Streak Legend',    'أسطورة السلاسل',    '100-day streak',                   '100 يوم متتالي',           'streak',    100,  2000),
  ('pt-collector',    '💰', 'Point Collector',  'جامع النقاط',       'Earn 1,000 points',                'اكسب 1,000 نقطة',          'points',    1000, 0),
  ('pt-master',       '💫', 'Point Master',     'سيد النقاط',        'Earn 5,000 points',                'اكسب 5,000 نقطة',          'points',    5000, 0),
  ('early-bird',      '🌅', 'Early Bird',       'الطائر الباكر',     'Book an appointment before 9 AM',  'احجز قبل الساعة 9 صباحاً', 'special',   1,    50),
  ('community-hero',  '🌍', 'Community Hero',   'بطل المجتمع',       'Visit 3 different centers',        'زُر 3 مراكز مختلفة',       'special',   3,    300);
