-- Opération Boules de Noël 2026 — accès restreint (déjà appliqué sur Supabase, migration « noel_boules_2026 »).
-- Fichier de référence : ne pas rejouer tel quel sur une base qui contient déjà ces tables.
create table if not exists public.noel_members (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.noel_members enable row level security;
-- Membres : Steven Beaumont et Jean-Baptiste Le Bon
insert into public.noel_members values ('492225fd-ee2d-4d79-8713-a22e9f24c40d'), ('fb8aadbe-f26c-4765-b4fa-fff399f8ffae') on conflict do nothing;
create or replace function public.noel_is_member() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.noel_members where user_id = auth.uid()) $$;
revoke all on function public.noel_is_member() from public, anon;
grant execute on function public.noel_is_member() to authenticated;
-- Tables : noel_vehicules (liste fournie plus tard), noel_ventes (1 vente = 1 boule), noel_bonus (boules bonus secrétaires remises)
-- RLS : toutes les politiques exigent noel_is_member() ; anon n'a aucun droit.
