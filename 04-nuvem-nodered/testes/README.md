# Testes da Etapa de Nuvem, MQTT, Node-RED e SQLite (`04-nuvem-nodered/testes/`)

Esta pasta reúne as evidências de validação da etapa de nuvem e os scripts de teste do banco de dados SQLite.

---

## Conteúdo desta Pasta

* **[`nodered_validacao_mqtt_rateio.jpeg`](./nodered_validacao_mqtt_rateio.jpeg)**
  * Captura de tela comprovando o Node-RED conectado ao broker MQTT (`broker.hivemq.com`), recebendo pacotes reais do Gateway Heltec V3 nos tópicos `unifesp/idc/medidor/comodo_1` e `unifesp/idc/medidor/area_comum` e calculando o rateio em tempo real.
* **`teste-banco-de-dados/`**
  * [`teste_consultas.sql`](./teste-banco-de-dados/teste_consultas.sql) — Consultas SQL (`SELECT`, `COUNT`, `AVG`, `MAX` agrupados por `node_id`) para validação do banco relacional **SQLite** (`medidor.db`) e comprovação da retenção de dados após reiniciar o Node-RED (**Desafio Extra +1,0 pt**).
* **`payloads-simulacao-mqtt/`**
  * [`payloads_exemplo.json`](./payloads-simulacao-mqtt/payloads_exemplo.json) — Payloads JSON de simulação para `comodo_1`, `comodo_2` e `area_comum` prontos para envio via MQTT Explorer ou nós `inject` no [`flows.json`](../fluxos-nodered/flows.json).
