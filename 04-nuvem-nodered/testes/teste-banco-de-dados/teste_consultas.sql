-- ============================================================================
-- Queries SQL de Teste e Validacao do Banco de Dados (medidor.db)
-- Podem ser executadas no DB Browser for SQLite ou via Python/CLI
-- ============================================================================

-- 1. Consultar as 20 leituras mais recentes (validacao apos reiniciar Node-RED)
SELECT
    id,
    timestamp,
    node_id,
    potencia_w,
    kwh_comodo_1,
    kwh_area_comum,
    fatura_morador_1_rs,
    fatura_morador_2_rs,
    fatura_total_rs
FROM leituras
ORDER BY id DESC
LIMIT 20;

-- 2. Contar total de registros salvos por no medidor
SELECT
    node_id,
    COUNT(*) AS total_leituras,
    ROUND(AVG(potencia_w), 2) AS potencia_media_w,
    ROUND(MAX(potencia_w), 2) AS pico_potencia_w
FROM leituras
GROUP BY node_id;

-- 3. Consultar o ultimo fechamento registrado na residencia
SELECT
    timestamp,
    kwh_comodo_1,
    kwh_comodo_2,
    kwh_area_comum,
    fatura_morador_1_rs,
    fatura_morador_2_rs,
    fatura_total_rs
FROM leituras
ORDER BY id DESC
LIMIT 1;
