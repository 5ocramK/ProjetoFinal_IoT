# 05 — Projeto e Impressão de Encapsulamento 3D (Desafio Extra)

**Pontuação Relacionada:**
* **+1,0 ponto (Desafio Extra):** Projeto e impressão de encapsulamento.
* **Requisito Dimensional:** Espaçamento de segurança entre as bordas da PCI e as paredes internas do encapsulamento.

---

## 1. Especificações Mecânicas do Gabinete

O encapsulamento deve alojar a **Placa de Circuito Impresso (`PROJETO_FINAL_PCI_v4`)** confeccionada na etapa `02-circuito-e-pci` com o módulo **Heltec WiFi LoRa 32 V3** e o sensor **ACS712** montados:

* **Fixação interna:** Alinhada aos **4 furos `M3`** (`H1` a `H4`) posicionados nos cantos da PCI v4.
* **Aberturas necessárias na tampa / laterais:**
  1. **Janela retangular superior:** Para visualização do display OLED 0.96" do Heltec V3.
  2. **Furo circular superior (Ø 7,5 mm):** Para passagem do eixo do potenciômetro `RV1` (`GPIO 4`).
  3. **Furo circular superior (Ø 5,5 mm):** Para exposição do sensor LDR `R3` (`GPIO 2`) à iluminação do cômodo.
  4. **Aberturas laterais:** Para acesso à porta USB-C do Heltec V3, passagem do conector/antena LoRa 915 MHz e acesso aos bornes `IP+` / `IP-` do módulo **ACS712 (`U2`)**.

---

## 2. O que salvar nesta pasta

* Arquivos de modelagem CAD (`.f3d`, `.step` ou `.scad`).
* Arquivos de malha prontos para fatiamento e impressão 3D (`caixa_base.stl` e `caixa_tampa.stl`).
* Fotos da peça impressa em 3D com a PCI montada em seu interior.
