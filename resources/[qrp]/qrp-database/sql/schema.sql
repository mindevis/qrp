-- Empty qRP schema. Import into an empty PostgreSQL database.

create table if not exists accounts (
  license text primary key,
  name text not null,
  fivem_id text,
  created_at timestamptz not null default now()
);

create table if not exists characters (
  id integer generated always as identity primary key,
  license text not null references accounts (license),
  name text not null,
  surname text not null,
  level integer not null default 1,
  cash integer not null default 0,
  bank integer not null default 0
);

create index if not exists characters_license_idx on characters (license);
