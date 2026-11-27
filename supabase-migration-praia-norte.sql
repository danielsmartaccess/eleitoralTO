-- ============================================================================
-- supabase-migration-praia-norte.sql
-- Abre a coleta "Praia Norte" (TO): eleição suplementar para prefeito(a),
-- instrumento de pergunta única. O modelo é EAV: basta uma linha em
-- `pesquisas` (rpc_sync_entrevista resolve pesquisa_id pelo município).
--
-- Idempotente: só insere se ainda não existir pesquisa para 'Praia Norte'.
-- ============================================================================

insert into public.pesquisas (nome, municipio, ativa)
select 'Pesquisa Eleitoral Praia Norte (TO) — Eleição Suplementar', 'Praia Norte', true
where not exists (
  select 1 from public.pesquisas where municipio = 'Praia Norte'
);

-- Conferência: deve listar Praia Norte como a única pesquisa ativa
select municipio, ativa, encerrada_em
  from public.pesquisas
 where ativa = true or municipio = 'Praia Norte'
 order by municipio;
