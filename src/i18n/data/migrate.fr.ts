// French text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries keyed by app slug.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Passer à Octapse | Apporter vos notes',
  description: 'Ouvrir tel quel un dossier de notes Markdown existant, ou reprendre les exports Markdown d’une autre app.',
  kicker: 'Migrer',
  h1: 'Apportez votre dossier. Gardez vos fichiers.',
  ledeSimple: 'Octapse lit des fichiers ordinaires dans un dossier de votre choix. Si vos notes sont déjà des fichiers, il suffit d’ouvrir ce dossier. Si elles vivent dans une autre app, enregistrez-en d’abord une copie.',
  ledeExpert: 'Octapse travaille sur de simples fichiers Markdown dans un dossier de votre choix. Il n’y a rien à importer : il suffit de lui indiquer vos notes, ou l’export d’une autre app.',
  pathsH: 'Deux façons de commencer',
  option: 'Option {n}',
  oneSimpleH: 'Vos notes sont déjà des fichiers',
  oneExpertH: 'Vous avez déjà des fichiers Markdown',
  oneSimple: 'Choisir ce dossier au premier démarrage d’Octapse. Octapse laisse chaque fichier tel quel jusqu’à ce que vous le modifiiez, et ne change alors que ce que vous avez tapé.',
  oneExpert: 'Choisir le dossier sur l’écran d’accueil. Octapse ne modifie aucun fichier tant que vous n’en modifiez pas un, et alors seulement ce que vous avez changé.',
  twoSimpleH: 'Vos notes sont dans une autre app',
  twoExpertH: 'Vos notes sont dans une autre app',
  twoSimple: 'La plupart des apps de notes peuvent enregistrer une copie de vos notes (souvent appelée « exporter »). Choisir Markdown, enregistrer la copie dans un dossier vide, puis ouvrir ce dossier dans Octapse. Les liens et les images suivent, dans la mesure où l’autre app les inclut dans la copie.',
  twoExpert: 'Les exporter en Markdown dans un dossier vide, puis ouvrir ce dossier. Les dossiers restent des dossiers ; les liens et les pièces jointes continuent de fonctionner là où l’export les conserve.',
  knowH: 'Bon à savoir',
  knowHtml: [
    'Enregistrer une copie ne change rien dans l’autre app. Vos notes y restent telles quelles.',
    'Les fichiers dont le nom se termine par <code>.md</code> sont du Markdown : du texte ordinaire avec un peu de mise en forme, comme un <code>#</code> devant un titre.',
    'Si la copie arrive sous forme de fichier <code>.zip</code>, la décompresser d’abord, puis ouvrir le dossier qu’elle contient.',
    'Envie de regarder d’abord ? Partir d’un des {folders}.',
  ],
  folders: 'dossiers d’exemple',
  appsH: 'Venir d’une autre app',
  appsSub: 'De courts guides, chacun vérifié avec la version actuelle.',
  readGuide: 'Lire le guide →',
  summaries: {
    obsidian: 'Ouvrir le dossier de votre coffre tel quel.',
    logseq: 'Ouvrir directement un graphe basé sur des fichiers.',
    joplin: 'Exporter en Markdown, puis ouvrir le dossier.',
    upnote: 'Exporter en Markdown, puis ouvrir le dossier.',
    bear: 'Exporter les notes en Markdown avec les pièces jointes.',
    'apple-notes': 'Exporter en Markdown, ou coller le texte.',
  },
  trademark: 'Chaque produit cité est une marque de son propriétaire. Octapse n’est affilié à aucun d’entre eux.',
  endHeadline: 'Envie de l’essayer sur votre propre dossier de notes ?',
  endSecondary: 'Découvrir toutes les fonctions',
};
