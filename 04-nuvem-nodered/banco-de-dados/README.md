# Banco de Dados Relacional SQLite (`04-nuvem-nodered/banco-de-dados/`)

**Desafio Extra (+1,0 ponto):** Implementação de banco de dados para histórico.

O sistema utiliza o banco de dados relacional **SQLite 3** (`medidor.db`) integrado diretamente ao **Node-RED** por meio do pacote oficial `node-red-node-sqlite`.

---

## Como funciona no Node-RED

1. **Inicialização automática (`CREATE TABLE IF NOT EXISTS`):** Ao iniciar o Node-RED, a tabela `leituras` é criada automaticamente (conforme [`schema.sql`](./schema.sql)) e o último estado salvo é recarregado para a memória.
2. **Gravação (`INSERT INTO leituras` — Prepared Statement):** Cada leitura recebida via **MQTT** é calculada e inserida no banco `medidor.db` usando parâmetros seguros (`$ts`, `$no`, `$pot`, etc.).
3. **Consulta (`SELECT * FROM leituras ORDER BY id DESC LIMIT 30`):** A rota `GET /api/medidor` consulta diretamente o banco SQLite. Assim, mesmo após **fechar e reiniciar o Node-RED**, todo o histórico continua preservado e exibido na página `http://localhost:1880/painel`.

---

## Pré-requisito no Node-RED (Instalação em 1 clique)

Antes de importar o `flows.json`, instale o nó do SQLite no Node-RED:
1. Abra o Node-RED (`http://localhost:1880`) → clique no menu **`☰`** (canto superior direito) → **Gerenciar paleta (*Manage palette*)**.
2. Vá na aba **Instalar (*Install*)**, busque por **`node-red-node-sqlite`** e clique em **Instalar**.
   *(Ou pelo terminal dentro de `~/.node-red`: `npm install node-red-node-sqlite`).*

---

## Estrutura da Tabela `leituras`

| Coluna | Tipo SQL | Descrição |
| :--- | :---: | :--- |
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | Chave primária sequencial |
| `timestamp` | `TEXT` | Data e hora (ISO-8601) da leitura |
| `node_id` | `TEXT` | Identificador do nó emissor (`comodo_1`, `comodo_2`, `area_comum`) |
| `potencia_w` | `REAL` | Potência instantânea recebida do nó (W) |
| `pot_comodo_1`, `pot_comodo_2`, `pot_area_comum` | `REAL` | Potência instantânea de cada ambiente (W) |
| `luz_comodo_1`, `luz_comodo_2`, `luz_area_comum` | `INTEGER` | Estado do LDR (`1` = Acesa, `0` = Apagada) |
| `kwh_comodo_1`, `kwh_comodo_2`, `kwh_area_comum` | `REAL` | Consumo acumulado de cada ambiente (kWh) |
| `rateio_comum_kwh` | `REAL` | Parcela da área comum atribuída a cada morador (kWh) |
| `fatura_morador_1_rs`, `fatura_morador_2_rs` | `REAL` | Fatura parcial individual com rateio (R\$) |
| `fatura_total_rs` | `REAL` | Fatura total acumulada da residência (R\$) |
