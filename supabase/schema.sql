-- =========================================================
-- Base de datos de Muchic (Supabase / PostgreSQL)
-- Pégalo completo en: Supabase > SQL Editor > New query > Run
-- Las cuentas de usuario las maneja Supabase Auth (tabla auth.users);
-- el nombre y el celular se guardan en los metadatos del usuario.
-- =========================================================

-- 1) PEDIDOS: cada usuario solo puede ver y crear los suyos
create table if not exists public.pedidos (
  id        uuid primary key default gen_random_uuid(),
  codigo    text not null unique,
  user_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  items     jsonb not null,                       -- [{id, nombre, cantidad, precioUnit, subtotal}]
  total     numeric(10,2) not null check (total > 0),
  entrega   jsonb not null,                       -- {nombre, dni, telefono, correo, direccion, distrito}
  pago      jsonb not null,                       -- {medio, referencia, ultimos4}  (nunca se guarda la tarjeta completa)
  estado    text not null default 'pagado',
  creado    timestamptz not null default now()
);

alter table public.pedidos enable row level security;

drop policy if exists "ver mis pedidos" on public.pedidos;
create policy "ver mis pedidos" on public.pedidos
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "crear mis pedidos" on public.pedidos;
create policy "crear mis pedidos" on public.pedidos
  for insert to authenticated with check (user_id = auth.uid());

-- 2) CONSULTAS (formulario de contacto): cualquiera puede enviar, nadie puede leer desde la web
create table if not exists public.consultas (
  id        uuid primary key default gen_random_uuid(),
  nombre    text not null,
  correo    text not null,
  telefono  text not null,
  tipo      text not null,
  ruc       text,
  mensaje   text not null,
  creado    timestamptz not null default now()
);

alter table public.consultas enable row level security;

drop policy if exists "enviar consultas" on public.consultas;
create policy "enviar consultas" on public.consultas
  for insert to anon, authenticated with check (true);
