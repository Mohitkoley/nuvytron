create table if not exists leads (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('contact', 'audit')),
  name text not null,
  email text not null,
  phone text,
  interest text,
  website text,
  message text,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_email_created_at_idx on leads (email, created_at desc);
