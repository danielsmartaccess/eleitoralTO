-- ============================================================================
-- supabase-migration-sao-joao-do-paraiso.sql
-- 1) Abre a coleta "São João do Paraíso" (MA): pesquisa municipal / cenário 2028.
-- 2) Encerra a coleta "João Lisboa - Municipal 2028" (encerrada_em = now():
--    rpc_sync_entrevista passa a recusar entrevista nova, mas aceita backlog
--    offline anterior à marca).
--
-- Idempotente: o insert só ocorre se a pesquisa ainda não existir; o update só
-- toca pesquisas ainda abertas.
-- ============================================================================

insert into public.pesquisas (nome, municipio, ativa)
select 'Pesquisa Municipal São João do Paraíso (MA) — Cenário 2028', 'São João do Paraíso', true
where not exists (
  select 1 from public.pesquisas where municipio = 'São João do Paraíso'
);

update public.pesquisas
   set ativa = false, encerrada_em = now()
 where municipio = 'João Lisboa - Municipal 2028'
   and encerrada_em is null;

-- Conferência
select municipio, ativa, encerrada_em
  from public.pesquisas
 where ativa = true or municipio in ('João Lisboa - Municipal 2028', 'São João do Paraíso')
 order by municipio;
