# 02 — Circuito de Bancada e Placa de Circuito Impresso (PCI)

**Pontuação Relacionada:**
* **1,0 ponto:** Validação de circuito.
* **3,0 pontos (Obrigatório):** Projeto, confecção e documentação da Placa de Circuito Impresso (PCI).

---

## 1. Projeto da PCI (`PROJETO_FINAL_PCI_v4` — KiCad)

A Placa de Circuito Impresso do **Nó Medidor** foi projetada no **KiCad** em **face única (`B.Cu`)**, com plano de terra (`GND`), folga de `1 mm` e 4 furos de fixação `M3` (`H1` a `H4`) nos cantos da placa.

### Pinagem Final (Consistente com o Esquemático v4 e `no-medidor-comodo_v2.ino`)

| Designador | Componente / Função | Conexão no Heltec WiFi LoRa 32 V3 (`U1`) | Observação Técnica |
| :---: | :--- | :---: | :--- |
| **`U1`** | **Heltec WiFi LoRa 32 V3** | 2x Barras de 18 pinos (`2.54 mm`) | Encaixe direto com Display OLED 0.96" e rádio LoRa SX1262 integrados |
| **`U2`** | **Módulo Sensor ACS712** | `VCC → +5V` (Pino 20) / `GND → GND` (Pino 19) / `OUT → R2 → GPIO 1` (Pino 12) | Sensor de corrente por efeito Hall com resistor `R2` (`10 kΩ`) em série até `GPIO 1` |
| **`R3` + `R1`** | **LDR 5 mm + Resistor 10 kΩ** | `+3V3` (Pino 2) → `LDR (R3)` → **`GPIO 2`** (Pino 13) → `R1 (10 kΩ)` → `GND` (Pino 1) | Divisor de tensão para detecção de iluminação acesa no cômodo |
| **`RV1`** | **Potenciômetro Linear 10 kΩ** | Pino 1 → `GND` / Pino 3 → `+3V3` / Pino 2 (Centro) → **`GPIO 4`** (Pino 15) | Simulação e ajuste de carga elétrica em bancada |
| **`H1`–`H4`** | **Furos de Fixação M3** | Isolados nos 4 cantos da placa | Suporte para fixação mecânica / encapsulamento |

*(Observação: Na placa Heltec V3, o Display OLED 0.96" utiliza internamente `SDA: GPIO 17`, `SCL: GPIO 18`, `RST: GPIO 21` e `Vext: GPIO 36`, e o rádio LoRa SX1262 utiliza `NSS: 8`, `SCK: 9`, `MOSI: 10`, `MISO: 11`, `RST: 12`, `BUSY: 13`, `DIO1: 14`.)*

---

## 2. Lista de Materiais (BOM) da PCI v4

* **1x** Placa **Heltec WiFi LoRa 32 V3** (com antena 915 MHz)
* **1x** Módulo sensor de corrente por efeito Hall **ACS712** (`U2`)
* **2x** Barras de pinos fêmea (*Female Headers*) de 18 pinos (passo 2,54 mm) para `U1` + barra de 3 pinos para `U2`
* **1x** Potenciômetro linear de `10 kΩ` (`RV1`)
* **1x** Fotoresistor **LDR 5 mm** (`R3`)
* **2x** Resistores de `10 kΩ` (1/4 W, THT) — `R1` (divisor do LDR) e `R2` (série da saída do ACS712)

---

## 3. Arquivos Disponíveis nesta Pasta

* **`esquematico/`**
  * [`PROJETO_FINAL_PCI_v4.kicad_sch`](./esquematico/PROJETO_FINAL_PCI_v4.kicad_sch) e [`PROJETO_FINAL_PCI_v4.kicad_pcb`](./esquematico/PROJETO_FINAL_PCI_v4.kicad_pcb) — Projeto completo no KiCad (esquemático e layout PCB).
  * [`esquematico_projeto_final.jpeg`](./esquematico/esquematico_projeto_final.jpeg) e [`pcb_projeto_final.jpeg`](./esquematico/pcb_projeto_final.jpeg) — Imagens exportadas do esquemático e do layout da placa.
* **`gerber/`**
  * Arquivos Gerber completos (`PROJETO_FINAL_PCI_v4-*.gbr`, `*.gbrjob`) e arquivos de furação (`*-PTH.drl`, `*-NPTH.drl`) prontos para fabricação/fresagem.
* **`fotos-validacao/`**
  * Validação em protoboard: [`validacao_circuito_foto.jpeg`](./fotos-validacao/validacao_circuito_foto.jpeg), [`validacao_circuito_teste_lora_ping_pong.jpeg`](./fotos-validacao/validacao_circuito_teste_lora_ping_pong.jpeg), [`validacao_circuito_medidor_e_gateway_mqtt.jpeg`](./fotos-validacao/validacao_circuito_medidor_e_gateway_mqtt.jpeg) e [`imagem_2026-11-18_141312110.png`](./fotos-validacao/imagem_2026-11-18_141312110.png).
  * Confecção e montagem da PCI: [`PCI_1.jpeg`](./fotos-validacao/PCI_1.jpeg), [`PCI_2.jpeg`](./fotos-validacao/PCI_2.jpeg), [`PCI_3.jpeg`](./fotos-validacao/PCI_3.jpeg) e [`PCI_4.jpeg`](./fotos-validacao/PCI_4.jpeg).
