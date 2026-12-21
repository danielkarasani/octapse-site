// Portuguese (Brazil) labels of the field diagrams on /demo. File names stay as they are; decimal comma, "%" without a space.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Escolha o diagrama da área',
  tabs: {
    control: { label: 'Controle', cmp: 'Comparar ζ = 0,70', file: 'PID-Loop.ink.svg: esquema do sistema de controle e resposta ao degrau', base: 'Referência ζ = 0,35 (Mp 30,9% · ts 4,57 s)', cmpSt: 'Comparando ζ = 0,35 com ζ = 0,70 (Mp 4,6% · ts 2,29 s)' },
    energy: { label: 'Energia', cmp: 'Comparar corte de pico com BESS', file: 'Microgrid-Dispatch.ink.svg: despacho de FV + BESS em 24 h', base: 'Pico FV 108 kW · pico de carga à noite 95 kW', cmpSt: 'O BESS limita a importação líquida a 62 kW (−34,7% da demanda de pico)' },
    mech: { label: 'Mecânica', cmp: 'Comparar +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: viga biapoiada, diagrama de corpo livre e momento fletor', base: 'Carga distribuída w = 12 kN/m · Mmax = 54,0 kN·m no meio do vão', cmpSt: 'Carga combinada +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Produção', cmp: 'Comparar balanceamento Kaizen', file: 'Line-Balance-VSM.ink.svg: takt da montagem e gráfico do gargalo', base: 'Eficiência da linha E = 72,6% · gargalo S3 (54 s)', cmpSt: 'Rebalanceamento Kaizen: máx. 43 s < takt · E = 91,2%' },
    econ: { label: 'Economia', cmp: 'Comparar −15% custo var.', file: 'Market-BreakEven.ink.svg: ponto de equilíbrio custo-volume-lucro', base: 'Ponto de equilíbrio de referência Q = 800 unidades (€ 96,0 mil)', cmpSt: '−15% de custo var. reduz o ponto de equilíbrio para 661 unidades (−17,4%)' },
  },
  annotations: 'Anotações',
  grid: 'Grade',
  ctrl: { aria: 'Diagrama de blocos de controle PID em malha fechada e curvas exatas de resposta ao degrau de segunda ordem', controller: 'Controlador PID', plant: 'Planta G(s)', stepH: 'Resposta ao degrau (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (referência)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'faixa de ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6% · ts = 2,29 s' },
  energy: { aria: 'Diagrama unifilar de microrrede e curvas de 24 horas de geração fotovoltaica, carga e corte de pico da bateria', pv: 'Arranjo FV', inverter: 'Inversor', inverterSub: 'η = 96,4%', bus: 'Barramento CA 400 V', busSub: '50 Hz · trifásico', load: 'Carga da instalação', loadSub: 'Base 32 · pico 95 kW', bess: 'BESS 240 kWh · corte de pico 80 kW', plotH: 'Despacho de potência 24 h [kW]', legPv: 'Geração FV', legLoad: 'Carga', legCap: 'Limite de importação BESS (62 kW)', pvPeak: 'Pico FV 108 kW', peak: 'Pico 95 kW', cap: 'Limite 62 kW (−34,7%)' },
  mech: { aria: 'Diagrama de carga de viga biapoiada e diagrama parabólico de momento fletor', span: 'Vão L = 6,0 m', plotH: 'Momento fletor M(x) [kN·m]', legUdl: 'Só carga distribuída', legCmp: 'Carga distribuída + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Fluxo de uma linha de montagem com cinco estações e balanceamento dos tempos de ciclo frente a um takt de 45 segundos', st: ['S1 Corte', 'S2 Solda', 'S3 Mont.', 'S4 Fiação', 'S5 CQ'], bottle: '54 s · gargalo', demand: 'Demanda: 80 unid./h · takt = 45 s · conteúdo de trabalho = 196 s', plotH: 'Tempo de ciclo por estação vs. takt [s]', legBase: 'Referência (E = 72,6%)', legCmp: 'Kaizen (E = 91,2%)', balanced: 'Balanceado: máx. 43 s < takt' },
  econ: { aria: 'Gráfico de ponto de equilíbrio custo-volume-lucro com a receita total frente ao custo total de referência e otimizado', fixed: 'Custo fixo F', fixedSub: '€ 40.000 / trim.', price: 'Preço unitário P', priceSub: '€ 120 / unid.', variable: 'Custo variável V', variableSub: '€ 70/u · margem € 50/u', be: 'Ponto de equilíbrio Q_BE = F / (P − V) = 800 unidades (receita de € 96.000)', plotH: 'Custo-volume-lucro [mil €]', rev: 'Receita RT', cost: 'Custo CT', tcCmp: 'CT (−15% V)', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (€ 96 mil)', beCmp: 'Q\'_BE = 661 (€ 79,3 mil)' },
};
