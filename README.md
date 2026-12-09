# Medidor de Energia Inteligente Residencial com Rateio via LoRa, MQTT e Node-RED

**Universidade Federal de São Paulo (UNIFESP) — Instituto de Ciência e Tecnologia (ICT - SJC)**  
**Disciplina:** Internet das Coisas (IdC)  
**Professor:** Prof. Dr. Gabriel de Freitas Fernandes  

---

## 1. Visão Geral do Projeto

Este projeto consiste em um **sistema IoT de medição e rateio inteligente de energia elétrica residencial**, projetado para dividir de forma justa a fatura mensal entre moradores de uma mesma residência (ex.: repúblicas, apartamentos compartilhados ou casas com múltiplos cômodos).

Cada cômodo (quarto individual ou área de uso comum, como sala, cozinha e lavanderia) possui um **Nó Medidor** que monitora a carga elétrica ativa e o estado de iluminação do ambiente. Os dados medidos são transmitidos sem fio via **LoRa (915 MHz)** para um **Nó Principal (Gateway)**, que publica as leituras via protocolo **MQTT** (`broker.hivemq.com`) para o **Node-RED**, responsável por calcular o rateio, persistir o histórico em banco de dados relacional **SQLite** (`medidor.db`) e exibir o painel web (`http://localhost:1880/painel`):

$$\text{Custo do Morador (R\$)} = \left( \text{kWh}_{\text{Individual}} + \frac{\sum \text{kWh}_{\text{Áreas Comuns}}}{N_{\text{Moradores}}} \right) \times \text{Tarifa Vigente}$$

---

## 2. Arquitetura do Sistema

```mermaid
flowchart LR
    subgraph Comodos["Nó Medidor (Cômodo Individual e Área Comum)"]
        N1["Heltec WiFi LoRa 32 V3 (PCI v4)<br/>ACS712 (GPIO 1) + LDR (GPIO 2) + Potenciômetro (GPIO 4)"]
    end

    subgraph Concentrador["Nó Principal (Gateway)"]
        GW["Heltec WiFi LoRa 32 V3<br/>LoRa SX1262 RX (915 MHz) + Display OLED + Wi-Fi + OTA"]
    end

    subgraph Nuvem["Etapa de Nuvem (MQTT + Node-RED + SQLite)"]
        MQTT["Broker MQTT<br/>(broker.hivemq.com:1883)"]
        NR["Node-RED<br/>(Rateio + API /api/medidor + Painel /painel)"]
        DB[("Banco de Dados SQLite<br/>(medidor.db)")]
    end

    N1 -- "LoRa 915 MHz (P2P / Prefixo UNIFESP_MED|)" --> GW
    GW -- "Wi-Fi (MQTT JSON)" --> MQTT
    MQTT --> NR
    NR <--> DB
```

### Hardware Utilizado
* **Microcontroladores e Transceptores LoRa:** Placas **Heltec WiFi LoRa 32 V3** (ESP32-S3 + Transceptor LoRa Semtech SX1262 915 MHz + Display OLED 0.96" I2C integrado).
* **Circuito de Medição e Placa de Circuito Impresso (PCI v4 — KiCad):**
  * **Sensoriamento de Corrente Elétrica (`U2` — ACS712):** Sensor de corrente por efeito Hall **ACS712** alimentado em `+5V`, com resistor `R2` de `10 kΩ` em série na saída `OUT` conectado ao **`GPIO 1`** (ADC de 12 bits).
  * **Detecção de Iluminação Acesa (`R3` — LDR 5 mm):** Fotoresistor (LDR) em divisor de tensão com resistor `R1` de `10 kΩ` conectado ao **`GPIO 2`**.
  * **Ajuste/Simulação de Carga (`RV1` — Potenciômetro 10 kΩ):** Conectado entre `+3V3` e `GND`, com o terminal central ligado ao **`GPIO 4`**.
  * **Placa de Circuito Impresso (`PROJETO_FINAL_PCI_v4`):** Projetada no **KiCad** em face única (`B.Cu`) com plano de terra (`GND`), folga de 1 mm e 4 furos de fixação `M3`.

---

## 3. Estrutura do Repositório

```text
├── Eng_Requisitos.xlsx             # Planilha oficial de Requisitos, Especificações Técnicas e Testes
├── README.md                       # Documentação principal do repositório
├── 01-requisitos/                  # Levantamento detalhado dos requisitos e critérios de aceitação
├── 02-circuito-e-pci/              # Esquemático KiCad, arquivos Gerber, fotos de bancada e da PCI confeccionada
├── 03-firmware/                    # Firmwares v1/v2 (Nó Medidor LoRa TX e Gateway MQTT/OTA) e testes isolados
├── 04-nuvem-nodered/               # Fluxo Node-RED (flows.json), painel web (painel.html) e Banco SQLite (medidor.db)
└── 05-encapsulamento-3d/           # Especificações e arquivos do gabinete impresso em 3D
```

---

## 4. Checklist de Entregas Obrigatórias e Pontuação

### Itens Obrigatórios (10 Pontos)
- [x] **1. Levantamento de Requisitos** *(1,0 pt — Documentação)* → Ver [`Eng_Requisitos.xlsx`](./Eng_Requisitos.xlsx) e [`01-requisitos/README.md`](./01-requisitos/README.md)
- [x] **2. Versionamento de Código no Git** *(Obrigatório)* → Repositório estruturado e versionado
- [x] **3. Validação de Circuito em Bancada** *(1,0 pt)* → Evidências em [`02-circuito-e-pci/fotos-validacao/`](./02-circuito-e-pci/fotos-validacao/) e [`03-firmware/testes/`](./03-firmware/testes/README.md)
- [x] **4. Uso de Comunicação LoRa (915 MHz)** *(Obrigatório)* → Validado em [`03-firmware/`](./03-firmware/README.md)
- [x] **5. Validação da Etapa de Nuvem (MQTT + Node-RED)** *(2,0 pts)* → Validado em [`04-nuvem-nodered/`](./04-nuvem-nodered/README.md)
- [x] **6. Projeto, Confecção e Documentação da Placa de Circuito Impresso (PCI)** *(3,0 pts)* → Esquemático, Gerbers e fotos da PCI pronta em [`02-circuito-e-pci/`](./02-circuito-e-pci/README.md)
- [ ] **7. Apresentação com Evidências de Funcionamento e Arguição Individual** *(3,0 pts)*

### Desafios Extras (+3 Pontos Extras)
- [x] **Desafio Extra 1 (+1,0 pt):** Atualização remota de firmware (*OTA — `ArduinoOTA`*) → Implementado em [`03-firmware/no-principal-gateway/no-principal-gateway_v2.ino`](./03-firmware/no-principal-gateway/no-principal-gateway_v2.ino) e [`03-firmware/testes/teste-wifi-mqtt/teste-wifi-mqtt.ino`](./03-firmware/testes/teste-wifi-mqtt/teste-wifi-mqtt.ino)
- [x] **Desafio Extra 2 (+1,0 pt):** Implementação de Banco de Dados para histórico (**SQLite 3 — `medidor.db`**) → Implementado em [`04-nuvem-nodered/banco-de-dados/`](./04-nuvem-nodered/banco-de-dados/README.md)
- [ ] **Desafio Extra 3 (+1,0 pt):** Projeto e impressão 3D de encapsulamento → Documentado em [`05-encapsulamento-3d/README.md`](./05-encapsulamento-3d/README.md)

---

### Padrão para mensagens de Commit
* `docs:` documentação, planilha de requisitos e fotos/evidências.
* `feat:` novas funcionalidades de firmware, fluxos do Node-RED, painel web ou banco de dados.
* `fix:` correções de bugs no código ou ajustes no circuito.
* `hw:` atualizações de esquemático, layout/Gerbers da PCI ou modelo 3D do encapsulamento.
