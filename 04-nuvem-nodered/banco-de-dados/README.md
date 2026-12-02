# Banco de Dados Histórico de Consumo (`04-nuvem-nodered/banco-de-dados/`)

**Desafio Extra (+1,0 ponto):** Implementação de banco de dados para histórico.

Cada leitura recebida pelo **Node-RED** via protocolo **MQTT** é processada pela função de rateio e gravada automaticamente de forma persistente no arquivo de banco de dados [`historico_consumo.csv`](./historico_consumo.csv) e disponibilizada na API `GET /api/medidor` e no Dashboard Web (`http://localhost:1880/painel`).

## Estrutura dos Campos Gravados

| Coluna | Tipo | Descrição |
| :--- | :---: | :--- |
| `timestamp` | ISO-8601 | Data e hora exatas da leitura recebida na nuvem |
| `node_id` | String | Identificador do nó emissor (`comodo_1`, `comodo_2`, `area_comum`) |
| `potencia_w` | Float | Potência instantânea medida no nó (W) |
| `kwh_comodo_1` | Float | Consumo acumulado do Quarto 1 (kWh) |
| `kwh_comodo_2` | Float | Consumo acumulado do Quarto 2 (kWh) |
| `kwh_area_comum` | Float | Consumo acumulado da Área Comum (kWh) |
| `fatura_morador_1_rs` | Float | Valor parcial da fatura do Morador 1 com rateio da área comum (R$) |
| `fatura_morador_2_rs` | Float | Valor parcial da fatura do Morador 2 com rateio da área comum (R$) |
| `fatura_total_rs` | Float | Valor total acumulado da residência (R$) |
