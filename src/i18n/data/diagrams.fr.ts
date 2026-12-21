// French labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Labels only, no address form; French number format (decimal comma, 30,9 %).
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Choisir le schéma du domaine',
  tabs: {
    control: { label: 'Automatique', cmp: 'Comparer ζ = 0,70', file: 'PID-Loop.ink.svg : schéma de la boucle de régulation et réponse indicielle', base: 'Référence ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Comparaison ζ = 0,35 et ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Énergie', cmp: 'Comparer l’écrêtage BESS', file: 'Microgrid-Dispatch.ink.svg : répartition PV + BESS sur 24 h', base: 'Pic PV 108 kW · pic de charge le soir 95 kW', cmpSt: 'Le BESS plafonne le soutirage net à 62 kW (−34,7 % de pointe)' },
    mech: { label: 'Mécanique', cmp: 'Comparer +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg : poutre sur deux appuis, bilan des forces et moment fléchissant', base: 'Charge répartie w = 12 kN/m · Mmax = 54,0 kN·m à mi-portée', cmpSt: 'Charge combinée +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Industrie', cmp: 'Comparer l’équilibrage Kaizen', file: 'Line-Balance-VSM.ink.svg : takt de montage et goulot d’étranglement', base: 'Efficacité de ligne E = 72,6 % · goulot S3 (54 s)', cmpSt: 'Rééquilibrage Kaizen : max 43 s < takt · E = 91,2 %' },
    econ: { label: 'Économie', cmp: 'Comparer −15 % de coût var.', file: 'Market-BreakEven.ink.svg : seuil de rentabilité coût-volume-profit', base: 'Seuil de rentabilité de référence Q = 800 unités (96,0 k€)', cmpSt: '−15 % de coût var. ramène le seuil à 661 unités (−17,4 %)' },
  },
  annotations: 'Annotations',
  grid: 'Grille',
  ctrl: { aria: 'Schéma fonctionnel d’une régulation PID en boucle fermée et courbes exactes de réponse indicielle du second ordre', controller: 'Régulateur PID', plant: 'Procédé G(s)', stepH: 'Réponse indicielle (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (référence)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'bande ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70 : Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Schéma unifilaire du micro-réseau et courbes sur 24 heures de production photovoltaïque, de charge et d’écrêtage des pointes par batterie', pv: 'Champ PV', inverter: 'Onduleur', inverterSub: 'η = 96,4 %', bus: 'Bus CA 400 V', busSub: '50 Hz · triphasé', load: 'Charge du site', loadSub: 'Base 32 · pic 95 kW', bess: 'BESS 240 kWh · écrêtage 80 kW', plotH: 'Répartition de puissance sur 24 h [kW]', legPv: 'Production PV', legLoad: 'Charge', legCap: 'Plafond de soutirage BESS (62 kW)', pvPeak: 'Pic PV 108 kW', peak: 'Pic 95 kW', cap: 'Plafond 62 kW (−34,7 %)' },
  mech: { aria: 'Schéma de charge d’une poutre sur deux appuis et diagramme parabolique du moment fléchissant', span: 'Portée L = 6,0 m', plotH: 'Moment fléchissant M(x) [kN·m]', legUdl: 'Charge répartie seule', legCmp: 'Charge répartie + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P : Mmax = 90,0 kN·m' },
  ind: { aria: 'Flux d’une ligne d’assemblage à cinq postes et équilibrage des temps de cycle par rapport à un takt de 45 secondes', st: ['S1 Découpe', 'S2 Soudure', 'S3 Assemb.', 'S4 Câblage', 'S5 Contrôle'], bottle: '54 s · goulot', demand: 'Demande : 80 unités/h · takt = 45 s · contenu de travail = 196 s', plotH: 'Temps de cycle par poste et takt [s]', legBase: 'Référence (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Équilibré : max 43 s < takt' },
  econ: { aria: 'Graphique coût-volume-profit du seuil de rentabilité : chiffre d’affaires total face au coût total de référence et optimisé', fixed: 'Coût fixe F', fixedSub: '40 000 € / trim.', price: 'Prix unitaire P', priceSub: '120 € / unité', variable: 'Coût variable V', variableSub: '70 €/u · marge 50 €/u', be: 'Seuil Q_BE = F / (P − V) = 800 unités (96 000 € de chiffre d’affaires)', plotH: 'Coût-volume-profit [k€]', rev: 'Recettes TR', cost: 'Coût TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
};
