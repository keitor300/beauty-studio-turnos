create extension if not exists btree_gist;

create type appointment_status as enum (
  'pending',
  'confirmed',
  'completed',
  'cancelled_by_client',
  'cancelled_by_business',
  'no_show'
);

create table business_settings (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  logo_url text,
  whatsapp text,
  instagram text,
  email text,
  address text,
  city text,
  map_url text,
  timezone text not null default 'America/Argentina/Buenos_Aires',
  booking_policy text not null,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table service_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order integer not null default 0,
  active boolean not null default true
);

create table services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references service_categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  short_description text,
  description text,
  benefits text[] not null default '{}',
  duration_minutes integer not null check (duration_minutes between 5 and 480),
  cleanup_minutes integer not null default 0 check (cleanup_minutes between 0 and 120),
  price numeric(12,2),
  promotional_price numeric(12,2),
  image_url text,
  gallery text[] not null default '{}',
  preparation text[] not null default '{}',
  aftercare text[] not null default '{}',
  active boolean not null default true,
  online_booking_enabled boolean not null default true,
  deposit_required boolean not null default false,
  deposit_amount numeric(12,2),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table professionals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  image_url text,
  active boolean not null default true
);

create table professional_services (
  professional_id uuid not null references professionals(id) on delete cascade,
  service_id uuid not null references services(id) on delete cascade,
  primary key (professional_id, service_id)
);

create table business_hours (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid references professionals(id) on delete cascade,
  weekday integer not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  active boolean not null default true,
  check (start_time < end_time)
);

create table schedule_blocks (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid references professionals(id) on delete cascade,
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now(),
  check (start_at < end_at)
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  phone text not null unique,
  email text,
  notes text,
  preferences text,
  consent_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table appointments (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  customer_id uuid not null references customers(id) on delete restrict,
  service_id uuid not null references services(id) on delete restrict,
  professional_id uuid references professionals(id) on delete set null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  status appointment_status not null default 'pending',
  customer_notes text,
  internal_notes text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  deposit_status text not null default 'not_required',
  deposit_amount numeric(12,2),
  payment_method text,
  payment_reference text,
  cancellation_token_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (start_at < end_at),
  exclude using gist (
    coalesce(professional_id, '00000000-0000-0000-0000-000000000000'::uuid) with =,
    tstzrange(start_at, end_at, '[)') with &&
  ) where (status in ('pending', 'confirmed'))
);

create table gallery_items (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  image_url text not null,
  sort_order integer not null default 0,
  active boolean not null default true
);

create table testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  content text not null,
  rating integer check (rating between 1 and 5),
  active boolean not null default false,
  sort_order integer not null default 0
);

create table inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  message text not null,
  source text,
  created_at timestamptz not null default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  source_page text,
  created_at timestamptz not null default now()
);

create table analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  properties jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index appointments_start_at_idx on appointments(start_at);
create index appointments_customer_id_idx on appointments(customer_id);
create index appointments_service_id_idx on appointments(service_id);
create index appointments_status_idx on appointments(status);
create index schedule_blocks_range_idx on schedule_blocks(start_at, end_at);
create index services_category_sort_idx on services(category_id, sort_order);

alter table business_settings enable row level security;
alter table service_categories enable row level security;
alter table services enable row level security;
alter table professionals enable row level security;
alter table professional_services enable row level security;
alter table business_hours enable row level security;
alter table schedule_blocks enable row level security;
alter table customers enable row level security;
alter table appointments enable row level security;
alter table gallery_items enable row level security;
alter table testimonials enable row level security;
alter table inquiries enable row level security;
alter table leads enable row level security;
alter table analytics_events enable row level security;

grant usage on schema public to anon, authenticated;
grant select on business_settings, service_categories, services, professionals, professional_services, business_hours, gallery_items, testimonials to anon, authenticated;
grant insert on customers, appointments, inquiries, leads, analytics_events to anon;
grant select, insert, update, delete on all tables in schema public to service_role;

create policy "Public can read active business settings" on business_settings for select to anon, authenticated using (true);
create policy "Public can read active categories" on service_categories for select to anon, authenticated using (active = true);
create policy "Public can read bookable services" on services for select to anon, authenticated using (active = true);
create policy "Public can read active professionals" on professionals for select to anon, authenticated using (active = true);
create policy "Public can read professional services" on professional_services for select to anon, authenticated using (true);
create policy "Public can read business hours" on business_hours for select to anon, authenticated using (active = true);
create policy "Public can read active gallery" on gallery_items for select to anon, authenticated using (active = true);
create policy "Public can read active testimonials" on testimonials for select to anon, authenticated using (active = true);

create policy "Public can create basic customers" on customers for insert to anon with check (true);
create policy "Public can create appointments" on appointments for insert to anon with check (status = 'pending');
create policy "Public can create inquiries" on inquiries for insert to anon with check (true);
create policy "Public can create leads" on leads for insert to anon with check (true);
create policy "Public can create analytics events" on analytics_events for insert to anon with check (true);

create policy "Authenticated admin read customers" on customers for select to authenticated using (true);
create policy "Authenticated admin manage appointments" on appointments for all to authenticated using (true) with check (true);
create policy "Authenticated admin manage services" on services for all to authenticated using (true) with check (true);
create policy "Authenticated admin manage agenda" on schedule_blocks for all to authenticated using (true) with check (true);
create policy "Authenticated admin manage hours" on business_hours for all to authenticated using (true) with check (true);

