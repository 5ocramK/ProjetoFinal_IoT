// Código executado dentro do nó Function "Calcula Rateio" do Node-RED
const TARIFA = 0.92;
const MORADORES = 2;

const d = msg.payload;
if (!d || !d.node_id) return null;

const est = global.get('medidor') || {
  comodo_1: { energia_kwh: 0.12, potencia_w: 0, luz_acesa: false },
  comodo_2: { energia_kwh: 0.15, potencia_w: 180, luz_acesa: false },
  area_comum: { energia_kwh: 0.08, potencia_w: 0, luz_acesa: false },
  historico: []
};

est[d.node_id] = {
  energia_kwh: Number(d.energia_kwh) || 0,
  potencia_w: Number(d.potencia_w) || 0,
  luz_acesa: Boolean(d.luz_acesa)
};

const rateio = est.area_comum.energia_kwh / MORADORES;
const fat1 = Number(((est.comodo_1.energia_kwh + rateio) * TARIFA).toFixed(2));
const fat2 = Number(((est.comodo_2.energia_kwh + rateio) * TARIFA).toFixed(2));
const total = Number((fat1 + fat2).toFixed(2));
const ts = new Date().toISOString();

const resumo = {
  ts,
  no: d.node_id,
  pot: Number(d.potencia_w) || 0,
  c1: est.comodo_1,
  c2: est.comodo_2,
  ac: est.area_comum,
  rateio: Number(rateio.toFixed(3)),
  fat1,
  fat2,
  total
};

est.ultimo = resumo;
est.historico.unshift(resumo);
if (est.historico.length > 30) est.historico.pop();
global.set('medidor', est);

const csv = `${ts},${d.node_id},${resumo.pot},${est.comodo_1.energia_kwh},${est.comodo_2.energia_kwh},${est.area_comum.energia_kwh},${fat1},${fat2},${total}`;
return [{ payload: resumo }, { payload: csv }];
