# 04 — Etapa de Nuvem (MQTT, Node-RED e Banco de Dados SQLite)

**Pontuação Relacionada:**
* **2,0 pontos (Obrigatório):** Validação de etapa de nuvem com protocolo **MQTT** e uso obrigatório do **Node-RED**.
* **+1,0 ponto (Desafio Extra):** Implementação de Banco de Dados relacional (**SQLite 3**) para histórico.

---

## 1. Estrutura de Tópicos MQTT

O **Heltec WiFi LoRa 32 V3 (Gateway)** publica os payloads JSON no broker **`broker.hivemq.com`** (porta `1883`) utilizando os tópicos abaixo:

| Tópico MQTT | Descrição | Uso no Node-RED |
| :--- | :--- | :--- |
| `unifesp/idc/medidor/comodo_1` | Leituras de consumo do Quarto do Morador 1 | Consumo individual Morador 1 |
| `unifesp/idc/medidor/comodo_2` | Leituras de consumo do Quarto do Morador 2 | Consumo individual Morador 2 |
| `unifesp/idc/medidor/area_comum` | Leituras de consumo da Área Comum (Sala/Cozinha) | Dividido igualmente entre os moradores |

*(No Node-RED, o nó `mqtt in` assina o tópico curinga `unifesp/idc/medidor/#` para receber todos os cômodos em um único ponto).*

---

## 2. Como o Fluxo no Node-RED Funciona (`fluxos-nodered/flows.json`)

O fluxo principal é dividido em **4 etapas**:

1. **Inicialização do Banco no Boot:** Executa automaticamente `CREATE TABLE IF NOT EXISTS leituras (...)` no banco **SQLite** (`medidor.db`) e faz um `SELECT ... LIMIT 1` para restaurar o último estado salvo caso o Node-RED tenha sido reiniciado.
2. **Ingestão MQTT + Cálculo de Rateio + Gravação SQL:**
   * Recebe os JSONs via `mqtt in` (ou pelos nós `inject` de simulação).
   * A função [`calcula_rateio.js`](./fluxos-nodered/calcula_rateio.js) atualiza o estado do cômodo recebido e calcula a divisão justa (tarifa de **R\$ 0,92/kWh**, 2 moradores):
     $$\text{kWh}_{\text{Rateio Comum}} = \frac{\text{kWh}_{\text{Área Comum}}}{N_{\text{Moradores}}}, \qquad \text{Fatura}_{i} = \left(\text{kWh}_{\text{Individual } i} + \text{kWh}_{\text{Rateio Comum}}\right) \times \text{Tarifa}$$
   * Insere cada leitura na tabela `leituras` do SQLite usando **Prepared Statement** (`INSERT INTO leituras (...) VALUES ($ts, $no, ...)`).
3. **API REST (`GET /api/medidor`):** Executa `SELECT * FROM leituras ORDER BY id DESC LIMIT 30` direto no SQLite e devolve o estado atual + histórico em JSON.
4. **Painel Web (`GET /painel`):** Serve a página [`painel.html`](./fluxos-nodered/painel.html), que consulta `/api/medidor` a cada 2 segundos e exibe os cartões dos moradores, área comum, total em R\$, status do LDR e a tabela histórica do banco de dados.

---

## 3. Como Executar Localmente

1. Instale o nó do SQLite no Node-RED: menu **`☰` → Gerenciar paleta → Instalar → `node-red-node-sqlite`**.
2. Abra o terminal na **raiz do repositório** (para os caminhos relativos funcionarem) e rode:
   ```powershell
   node-red
   ```
3. Acesse `http://localhost:1880`, vá em **`☰` → Importar** e selecione [`fluxos-nodered/flows.json`](./fluxos-nodered/flows.json) → **Implementar (Deploy)**.
4. Abra o painel de acompanhamento em **`http://localhost:1880/painel`**.

---

## 4. Arquivos desta Pasta

* **`fluxos-nodered/`**
  * [`flows.json`](./fluxos-nodered/flows.json) — Fluxo completo do Node-RED (MQTT + SQLite + API REST + Painel Web).
  * [`calcula_rateio.js`](./fluxos-nodered/calcula_rateio.js) — Código-fonte formatado da função de cálculo de rateio e montagem dos parâmetros SQL.
  * [`painel.html`](./fluxos-nodered/painel.html) — Página web de acompanhamento servida em `http://localhost:1880/painel`.
* **`banco-de-dados/`**
  * [`medidor.db`](./banco-de-dados/medidor.db) — Arquivo do banco de dados relacional SQLite 3.
  * [`schema.sql`](./banco-de-dados/schema.sql) — Script DDL de criação da tabela `leituras` e índices.
  * [`README.md`](./banco-de-dados/README.md) — Documentação das colunas e funcionamento do SQLite.
* **`testes/`**
  * [`nodered_validacao_mqtt_rateio.jpeg`](./testes/nodered_validacao_mqtt_rateio.jpeg) — Print de validação do fluxo recebendo pacotes reais via MQTT.
  * [`teste-banco-de-dados/teste_consultas.sql`](./testes/teste-banco-de-dados/teste_consultas.sql) — Queries SQL de validação (`SELECT`, `COUNT`, `AVG`, `MAX`).
