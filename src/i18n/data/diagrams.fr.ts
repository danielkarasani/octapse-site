// French labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Labels only, no address form; French number format (decimal comma, 30,9 %).
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Choisir le schéma du domaine',
  tabs: {
    control: { label: 'Automatique', file: 'PID-Loop.svg : schéma de la boucle de régulation et réponse indicielle', base: 'Référence ζ = 0,35 (Mp 30,9 % · ts 4,57 s)' },
    energy: { label: 'Énergie', file: 'Microgrid-Dispatch.svg : répartition PV + BESS sur 24 h', base: 'Pic PV 108 kW · pic de charge le soir 95 kW' },
    mech: { label: 'Mécanique', file: 'Beam-SFD-BMD.svg : poutre sur deux appuis, bilan des forces et moment fléchissant', base: 'Charge répartie w = 12 kN/m · Mmax = 54,0 kN·m à mi-portée' },
    ind: { label: 'Industrie', file: 'Line-Balance-VSM.svg : takt de montage et goulot d’étranglement', base: 'Efficacité de ligne E = 72,6 % · goulot S3 (54 s)' },
    econ: { label: 'Économie', file: 'Market-BreakEven.svg : seuil de rentabilité coût-volume-profit', base: 'Seuil de rentabilité de référence Q = 800 unités (96,0 k€)' },
  },
  annotations: 'Annotations',
  grid: 'Grille',
  ctrl: { aria: 'Schéma fonctionnel d’une régulation PID en boucle fermée et courbes exactes de réponse indicielle du second ordre', controller: 'Régulateur PID', plant: 'Procédé G(s)', stepH: 'Réponse indicielle (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (référence)', y1: '1,0', y05: '0,5', band: 'bande ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s' },
  energy: { aria: 'Schéma unifilaire du micro-réseau et courbes sur 24 heures de production photovoltaïque et de charge', pv: 'Champ PV', inverter: 'Onduleur', inverterSub: 'η = 96,4 %', bus: 'Bus CA 400 V', busSub: '50 Hz · triphasé', load: 'Charge du site', loadSub: 'Base 32 · pic 95 kW', bess: 'BESS 240 kWh · écrêtage 80 kW', plotH: 'Répartition de puissance sur 24 h [kW]', legPv: 'Production PV', legLoad: 'Charge', pvPeak: 'Pic PV 108 kW', peak: 'Pic 95 kW' },
  mech: { aria: 'Schéma de charge d’une poutre sur deux appuis et diagramme parabolique du moment fléchissant', span: 'Portée L = 6,0 m', plotH: 'Moment fléchissant M(x) [kN·m]', legUdl: 'Charge répartie seule', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Flux d’une ligne d’assemblage à cinq postes et équilibrage des temps de cycle par rapport à un takt de 45 secondes', st: ['S1 Découpe', 'S2 Soudure', 'S3 Assemb.', 'S4 Câblage', 'S5 Contrôle'], bottle: '54 s · goulot', demand: 'Demande : 80 unités/h · takt = 45 s · contenu de travail = 196 s', plotH: 'Temps de cycle par poste et takt [s]', legBase: 'Référence (E = 72,6 %)' },
  econ: { aria: 'Graphique coût-volume-profit du seuil de rentabilité : chiffre d’affaires total face au coût total', fixed: 'Coût fixe F', fixedSub: '40 000 € / trim.', price: 'Prix unitaire P', priceSub: '120 € / unité', variable: 'Coût variable V', variableSub: '70 €/u · marge 50 €/u', be: 'Seuil Q_BE = F / (P − V) = 800 unités (96 000 € de chiffre d’affaires)', plotH: 'Coût-volume-profit [k€]', rev: 'Recettes TR', cost: 'Coût TC', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)' },
};
