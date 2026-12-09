# 03 — Firmware (Nó Medidor LoRa TX e Gateway LoRa RX / MQTT / OTA)

**Requisitos Relacionados:**
* **Obrigatório:** Uso de comunicação LoRa (915 MHz).
* **Obrigatório (2,0 pts):** Envio para nuvem com uso de protocolo MQTT.
* **Desafio Extra (+1,0 pt):** Atualização remota de firmware (*OTA — `ArduinoOTA`*).

---

## 1. Organização das Subpastas e Versões

* **`no-medidor-comodo/`** — Firmware do **Heltec WiFi LoRa 32 V3 (Transmissor — Cômodo e Área Comum)**:
  * [`no-medidor-comodo_v2.ino`](./no-medidor-comodo/no-medidor-comodo_v2.ino) *(Versão Atual — compatível com a PCI v4)*:
    * Lê os pinos ADC de 12 bits: **`GPIO 1`** (ACS712), **`GPIO 2`** (LDR) e **`GPIO 4`** (Potenciômetro).
    * Calibra o ponto zero (`0 A`) do ACS712 na inicialização, calcula corrente (A), potência ativa (W) e integra o consumo acumulado (Wh/kWh) a cada 1 segundo.
    * Atualiza o display OLED 0.96" local e transmite via **LoRa 915 MHz (SX1262)** a cada 2 segundos com o prefixo `UNIFESP_MED|<node_id>|<json>`, alternando entre `comodo_1` e `area_comum` no modo demonstração (`ALTERNAR_COMODOS_DEMO = true`).
  * [`no-medidor-comodo_v1.ino`](./no-medidor-comodo/no-medidor-comodo_v1.ino) e [`output_no_medidor_v1.txt`](./no-medidor-comodo/output_no_medidor_v1.txt): Primeira versão validada na protoboard e log serial correspondente.

* **`no-principal-gateway/`** — Firmware do **Heltec WiFi LoRa 32 V3 (Receptor / Gateway)**:
  * [`no-principal-gateway_v2.ino`](./no-principal-gateway/no-principal-gateway_v2.ino) *(Versão Atual)*:
    * Escuta continuamente pacotes **LoRa 915 MHz** com buffer protegido (`256 bytes`) e filtra apenas mensagens iniciadas por `UNIFESP_MED|`, descartando interferências de outras redes LoRa na mesma frequência.
    * Exibe no display OLED o contador de pacotes, nó de origem, `RSSI`, `SNR` e status de publicação MQTT.
    * Conecta ao Wi-Fi, mantém **atualização remota OTA (`ArduinoOTA`)** ativa (`heltec-gateway-iot`) e publica o JSON no broker **`broker.hivemq.com:1883`** nos tópicos `unifesp/idc/medidor/<node_id>` (com reconexão não bloqueante para não interromper a recepção LoRa).
  * [`no-principal-gateway_v1.ino`](./no-principal-gateway/no-principal-gateway_v1.ino) e [`output_lora_gateway_v1.txt`](./no-principal-gateway/output_lora_gateway_v1.txt): Primeira versão e log de validação.

* **`testes/`** — Códigos e logs de **validação isolada de bancada** (ver [`testes/README.md`](./testes/README.md)):
  * `teste-sensores-acs712-ldr/`
  * `teste-lora-ping-pong/`
  * `teste-wifi-mqtt/`

---

## 2. Padronização do Pacote LoRa e Payload MQTT (Contrato de Dados)

No enlace **LoRa**, o pacote trafega no formato `UNIFESP_MED|<node_id>|<JSON>`. O Gateway valida o prefixo, extrai o `<node_id>` para montar o tópico MQTT (`unifesp/idc/medidor/<node_id>`) e publica o payload **JSON**:

```json
{
  "node_id": "comodo_1",
  "tipo": "individual",
  "morador": "Morador 1",
  "seq": 42,
  "tensao_v": 127.0,
  "corrente_a": 4.52,
  "potencia_w": 574.0,
  "energia_kwh": 1.245,
  "luz_acesa": true
}
```

Para a **Área Comum**, o campo `"tipo"` é `"comum"`:

```json
{
  "node_id": "area_comum",
  "tipo": "comum",
  "morador": "Compartilhado",
  "seq": 43,
  "tensao_v": 127.0,
  "corrente_a": 1.65,
  "potencia_w": 210.0,
  "energia_kwh": 0.860,
  "luz_acesa": true
}
```

---

## 3. Parâmetros RF LoRa (SX1262 — Heltec V3)

| Parâmetro | Valor Definido |
| :--- | :--- |
| **Frequência** | `915 MHz` (Faixa ISM ANATEL Brasil) |
| **Spreading Factor (SF)** | `SF7` |
| **Bandwidth (BW)** | `125 kHz` (`0`) |
| **Coding Rate (CR)** | `4/5` (`1`) |
| **Potência de Transmissão (TX)** | `14 dBm` |
| **Preamble Length** | `8 símbolos` |
| **CRC** | `Habilitado (ON)` |

### Bibliotecas Necessárias na Arduino IDE
1. **Heltec ESP32 Dev-Boards** (`LoRaWan_APP.h` e `HT_SSD1306Wire.h`)
2. **PubSubClient** *(por Nick O'Leary)* — para comunicação MQTT no Gateway
3. **ArduinoOTA** *(nativa do core ESP32)* — para atualização de firmware via Wi-Fi
