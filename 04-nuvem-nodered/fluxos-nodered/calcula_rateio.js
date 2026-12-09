// Código executado dentro do nó Function "Calcula Rateio + SQL Insert" do Node-RED
const TARIFA = 0.92;
const MORADORES = 2;

const d = msg.payload;
if (!d || !d.node_id) return null;

const est = global.get('medidor') || {
  comodo_1:   { energia_kwh: 0.12, potencia_w: 0,   luz_acesa: false },
  comodo_2:   { energia_kwh: 0.15, potencia_w: 180, luz_acesa: false },
  area_comum: { energia_kwh: 0.08, potencia_w: 0,   luz_acesa: false }
};

est[d.node_id] = {
  energia_kwh: Number(d.energia_kwh) || 0,
  potencia_w:  Number(d.potencia_w)  || 0,
  luz_acesa:   Boolean(d.luz_acesa)
};

const rateio = Number((est.area_comum.energia_kwh / MORADORES).toFixed(3));
const fat1   = Number(((est.comodo_1.energia_kwh + rateio) * TARIFA).toFixed(2));
const fat2   = Number(((est.comodo_2.energia_kwh + rateio) * TARIFA).toFixed(2));
const total  = Number((fat1 + fat2).toFixed(2));
const ts     = new Date().toISOString();

global.set('medidor', est);

const resumo = {
  ts,
  no: d.node_id,
  pot: Number(d.potencia_w) || 0,
  c1: est.comodo_1,
  c2: est.comodo_2,
  ac: est.area_comum,
  rateio,
  fat1,
  fat2,
  total
};

// Parâmetros seguros (Prepared Statement) para o nó SQLite
const msgSQL = {
  params: {
    $ts:     ts,
    $no:     d.node_id,
    $pot:    resumo.pot,
    $pot_c1: est.comodo_1.potencia_w,
    $pot_c2: est.comodo_2.potencia_w,
    $pot_ac: est.area_comum.potencia_w,
    $luz_c1: est.comodo_1.luz_acesa ? 1 : 0,
    $luz_c2: est.comodo_2.luz_acesa ? 1 : 0,
    $luz_ac: est.area_comum.luz_acesa ? 1 : 0,
    $kwh_c1: est.comodo_1.energia_kwh,
    $kwh_c2: est.comodo_2.energia_kwh,
    $kwh_ac: est.area_comum.energia_kwh,
    $rateio: rateio,
    $fat1:   fat1,
    $fat2:   fat2,
    $total:  total
  }
};

return [{ payload: resumo }, msgSQL];
