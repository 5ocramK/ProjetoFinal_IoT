# Testes Isolados de Firmware e Hardware (`03-firmware/testes/`)

Esta pasta contém os **códigos e logs de teste unitário/isolado** executados na protoboard antes da integração final do Nó Medidor e do Gateway, comprovando as rotinas de teste da planilha [`Eng_Requisitos.xlsx`](../../Eng_Requisitos.xlsx).

---

## Subpastas e Evidências de Teste

* **`teste-sensores-acs712-ldr/`**
  * [`teste-sensores-acs712-ldr.ino`](./teste-sensores-acs712-ldr/teste-sensores-acs712-ldr.ino) — Código de leitura ADC do ACS712, potenciômetro e LDR com exibição no OLED e Monitor Serial.
  * [`output_teste_sensores.txt`](./teste-sensores-acs712-ldr/output_teste_sensores.txt) — Log serial comprovando a leitura contínua de tensão, corrente simulada, estado do LDR (`ACESA +60W`) e integração de energia (`Wh`).
* **`teste-lora-ping-pong/`**
  * [`teste_lora_ping.ino`](./teste-lora-ping-pong/teste_lora_ping.ino) e [`teste_lora_pong.ino`](./teste-lora-ping-pong/teste_lora_pong.ino) — Teste de envio de 100 pacotes sequenciais (`PING:1` a `PING:100`) em 915 MHz com filtro contra pacotes externos de outros grupos.
  * [`output_teste_lora_ping_pong.txt`](./teste-lora-ping-pong/output_teste_lora_ping_pong.txt) e [`validacao_circuito_teste_lora_ping_pong.jpeg`](./teste-lora-ping-pong/validacao_circuito_teste_lora_ping_pong.jpeg) — Evidências mostrando **100% de PDR**, **RSSI entre -23 dBm e -28 dBm**, **SNR entre 11 dB e 13 dB** e rejeição segura de pacotes externos.
* **`teste-wifi-mqtt/`**
  * [`teste-wifi-mqtt.ino`](./teste-wifi-mqtt/teste-wifi-mqtt.ino) — Teste isolado de conexão Wi-Fi, publicação JSON no broker MQTT (`broker.hivemq.com`) e atualização remota **OTA (`ArduinoOTA`)**.
