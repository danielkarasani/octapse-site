// Portuguese (Brazil) labels of the field diagrams on /demo. File names stay as they are; decimal comma, "%" without a space.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Escolha o diagrama da área',
  tabs: {
    control: { label: 'Controle', file: 'PID-Loop.svg: esquema do sistema de controle e resposta ao degrau', base: 'Referência ζ = 0,35 (Mp 30,9% · ts 4,57 s)' },
    energy: { label: 'Energia', file: 'Microgrid-Dispatch.svg: despacho de FV + BESS em 24 h', base: 'Pico FV 108 kW · pico de carga à noite 95 kW' },
    mech: { label: 'Mecânica', file: 'Beam-SFD-BMD.svg: viga biapoiada, diagrama de corpo livre e momento fletor', base: 'Carga distribuída w = 12 kN/m · Mmax = 54,0 kN·m no meio do vão' },
    ind: { label: 'Produção', file: 'Line-Balance-VSM.svg: takt da montagem e gráfico do gargalo', base: 'Eficiência da linha E = 72,6% · gargalo S3 (54 s)' },
    econ: { label: 'Economia', file: 'Market-BreakEven.svg: ponto de equilíbrio custo-volume-lucro', base: 'Ponto de equilíbrio de referência Q = 800 unidades (€ 96,0 mil)' },
  },
  annotations: 'Anotações',
  grid: 'Grade',
  ctrl: { aria: 'Diagrama de blocos de controle PID em malha fechada e curvas exatas de resposta ao degrau de segunda ordem', controller: 'Controlador PID', plant: 'Planta G(s)', stepH: 'Resposta ao degrau (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (referência)', y1: '1,0', y05: '0,5', band: 'faixa de ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s' },
  energy: { aria: 'Diagrama unifilar de microrrede e curvas de 24 horas de geração fotovoltaica e carga', pv: 'Arranjo FV', inverter: 'Inversor', inverterSub: 'η = 96,4%', bus: 'Barramento CA 400 V', busSub: '50 Hz · trifásico', load: 'Carga da instalação', loadSub: 'Base 32 · pico 95 kW', bess: 'BESS 240 kWh · corte de pico 80 kW', plotH: 'Despacho de potência 24 h [kW]', legPv: 'Geração FV', legLoad: 'Carga', pvPeak: 'Pico FV 108 kW', peak: 'Pico 95 kW' },
  mech: { aria: 'Diagrama de carga de viga biapoiada e diagrama parabólico de momento fletor', span: 'Vão L = 6,0 m', plotH: 'Momento fletor M(x) [kN·m]', legUdl: 'Só carga distribuída', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Fluxo de uma linha de montagem com cinco estações e balanceamento dos tempos de ciclo frente a um takt de 45 segundos', st: ['S1 Corte', 'S2 Solda', 'S3 Mont.', 'S4 Fiação', 'S5 CQ'], bottle: '54 s · gargalo', demand: 'Demanda: 80 unid./h · takt = 45 s · conteúdo de trabalho = 196 s', plotH: 'Tempo de ciclo por estação vs. takt [s]', legBase: 'Referência (E = 72,6%)' },
  econ: { aria: 'Gráfico de ponto de equilíbrio custo-volume-lucro com a receita total frente ao custo total', fixed: 'Custo fixo F', fixedSub: '€ 40.000 / trim.', price: 'Preço unitário P', priceSub: '€ 120 / unid.', variable: 'Custo variável V', variableSub: '€ 70/u · margem € 50/u', be: 'Ponto de equilíbrio Q_BE = F / (P − V) = 800 unidades (receita de € 96.000)', plotH: 'Custo-volume-lucro [mil €]', rev: 'Receita RT', cost: 'Custo CT', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (€ 96 mil)' },
};
