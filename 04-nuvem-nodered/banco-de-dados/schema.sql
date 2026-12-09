-- ============================================================================
-- PROJETO FINAL IoT - UNIFESP ICT SJC
-- Schema do Banco de Dados Relacional SQLite (medidor.db)
-- Desafio Extra (+1,0 ponto): Implementacao de Banco de Dados para Historico
-- ============================================================================

CREATE TABLE IF NOT EXISTS leituras (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp           TEXT    NOT NULL,
    node_id             TEXT    NOT NULL,
    potencia_w          REAL    NOT NULL,
    pot_comodo_1        REAL    NOT NULL,
    pot_comodo_2        REAL    NOT NULL,
    pot_area_comum      REAL    NOT NULL,
    luz_comodo_1        INTEGER NOT NULL,
    luz_comodo_2        INTEGER NOT NULL,
    luz_area_comum      INTEGER NOT NULL,
    kwh_comodo_1        REAL    NOT NULL,
    kwh_comodo_2        REAL    NOT NULL,
    kwh_area_comum      REAL    NOT NULL,
    rateio_comum_kwh    REAL    NOT NULL,
    fatura_morador_1_rs REAL    NOT NULL,
    fatura_morador_2_rs REAL    NOT NULL,
    fatura_total_rs     REAL    NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_leituras_timestamp ON leituras (timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_leituras_node_id   ON leituras (node_id);
