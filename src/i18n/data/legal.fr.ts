// French text of /privacy and /legal (src/i18n/strings/legal.ts), same shape as English.
// Drafted by Claude, not checked by a lawyer; the Italian text is meant to become binding.
// Address: "vous" (legal text). Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Confidentialité | Octapse',
  description: 'Ce que l’app et le site Octapse font des données.',
  kicker: 'Confidentialité',
  h1: 'Confidentialité',
  ledeSimple: 'Ce qu’il advient de vos données, d’abord en termes simples. Le texte complet suit plus bas.',
  ledeExpert: 'La politique de l’app et de ce site, suivie de la façon dont le site l’applique.',
  aria: 'Politique de confidentialité',
  draft: 'Brouillon : ce texte n’a pas encore été vérifié par un juriste. La version italienne sera celle qui fait foi.',
  shortH: 'En bref',
  shortLabels: { notes: 'Vos notes restent chez vous.', sync: 'La synchronisation, c’est votre choix.', site: 'Ce site ne garde rien.', host: 'Une seule entreprise voit votre visite.', ask: 'Vous pouvez demander.' },
  short: {
    notes: 'Ce sont des fichiers dans le dossier que vous choisissez sur votre téléphone ou votre ordinateur. L’app n’a pas de compte et ne nous envoie rien.',
    sync: 'L’app n’envoie vos notes que si vous l’activez, et uniquement au serveur que vous avez indiqué.',
    site: 'Pas de cookies, pas de pistage, rien d’enregistré sur votre appareil. Le mode sombre et le choix Simple ou Expert ne sont retenus que tant que cet onglet reste ouvert.',
    host: 'Cloudflare livre ces pages et voit donc votre adresse internet, comme tout hébergeur web.',
    ask: 'Écrivez-nous pour savoir quelles données nous détenons sur vous, ou pour les faire corriger ou supprimer.',
  },
  shortNote: 'Ce résumé aide à lire le texte ci-dessous ; seul le texte complet fait foi.',
  fullH: 'Le texte complet',
  appH: 'Partie 1 : l’app Octapse',
  app: 'Octapse ne collecte, ne transmet ni ne partage de données personnelles. Elle n’a ni compte, ni statistiques, ni publicité, ni rapports de plantage. Vos notes restent dans le dossier que vous choisissez ; Octapse ne lit et n’écrit que là, ainsi que dans son cache local et ses réglages.',
  appFolder: 'Sur Android, vos notes se trouvent dans le stockage privé de l’app ou dans un dossier que vous choisissez. Pour un dossier que vous choisissez, Android demande l’autorisation « Accès à tous les fichiers » ; Octapse ne lit et n’écrit que dans ce dossier.',
  appNet: 'Certaines parties facultatives peuvent utiliser internet, par exemple pour afficher l’aperçu d’un lien web. Chacune reste désactivée tant que vous ne l’activez pas et ne contacte que les adresses que vous avez autorisées.',
  siteH: 'Partie 2 : ce site',
  donateHtml: 'Si vous choisissez de faire un don depuis la {donate}, le paiement a lieu sur le site du service choisi ({services}), pas ici. Ce service transmet à l’éditeur ce que vous y saisissez, comme votre nom, votre adresse e-mail, le montant et un éventuel message ; l’éditeur ne l’utilise que pour conserver la trace du paiement comme la loi l’exige. Sur son site, la politique de confidentialité propre à chaque service s’applique.',
  siteHtml: 'Ce site ne dépose aucun cookie, n’enregistre rien sur votre appareil et ne charge rien depuis d’autres sites. Cloudflare traite votre adresse IP pour livrer les pages et protéger contre les attaques (intérêt légitime, art. 6, paragraphe 1, point f du RGPD) ; elle n’est conservée que pendant une durée limitée, comme le décrivent les conditions de confidentialité de Cloudflare. Les transferts vers les États-Unis reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework).',
  mail: 'Si vous nous écrivez par e-mail, nous utilisons votre adresse et votre message uniquement pour vous répondre et corriger le problème décrit (intérêt légitime, art. 6, paragraphe 1, point f du RGPD). Sur demande, nous les supprimons.',
  github: 'Si vous signalez quelque chose sur GitHub, votre signalement et le nom de votre compte y sont publics, et la politique de confidentialité de GitHub s’applique.',
  bothH: 'Les deux parties',
  controllerHtml: 'Responsable du traitement : {controller}, {contact}.',
  rights: 'Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, et vous opposer à leur traitement. Vous pouvez aussi introduire une réclamation auprès du Garante per la protezione dei dati personali.',
  techH: 'Détails techniques',
  techHtml: [
    `Chaque page est envoyée avec ${csp} et <code>frame-ancestors 'none'</code> : le navigateur ne charge les scripts, styles, polices, images et cadres que depuis ce site.`,
    '<code>Referrer-Policy: no-referrer</code> ; <code>Permissions-Policy</code> désactive la caméra, le micro et la localisation.',
    'Le thème et le choix Simple/Expert sont gardés dans le <code>window.name</code> de l’onglet : pas de cookie, ni <code>localStorage</code> ni <code>sessionStorage</code>, rien d’écrit sur le disque, tout disparaît à la fermeture de l’onglet.',
    'La compilation échoue si une page charge un fichier depuis un autre hôte (<code>scripts/check-budget.mjs</code>) ; le site n’a aucun script de statistiques ni de pistage.',
    'Les dossiers d’exemple sont des fichiers zip construits avec le site et servis par lui ; en télécharger un est une requête de page ordinaire.',
  ],
  changed: 'Dernière modification :',
  slots: { publisher: 'éditeur', contact: 'adresse de contact', date: 'date' },
  donateLink: 'page de dons',
};

export const legal: LegalText = {
  title: 'Mentions légales | Octapse',
  description: 'Informations sur l’éditeur.',
  kicker: 'Mentions légales',
  h1: 'Mentions légales',
  ledeSimple: 'Chaque site doit dire qui l’exploite. Voici les informations pour Octapse.',
  ledeExpert: 'Informations sur l’éditeur exigées par la loi italienne (D.Lgs. 70/2003, art. 7).',
  aria: 'Éditeur',
  draft: 'Brouillon : ce texte n’a pas encore été vérifié par un juriste. La version italienne (Note legali) sera celle qui fait foi.',
  labels: { publisher: 'Éditeur', seat: 'Basé à', address: 'Adresse', mail: 'E-mail' },
  slots: { publisher: 'éditeur', contact: 'adresse de contact' },
  seat: 'Merano, Haut-Adige, Italie',
  simpleHtml: 'Une question sur l’app, ou quelque chose qui ne fonctionne pas ? La {support} explique comment nous joindre. Ce qu’il advient de vos données se trouve sur la {privacy}.',
  expertHtml: 'Protection des données : {privacy}. Questions et rapports de bug : {support}.',
  links: { privacy: 'page Confidentialité', privacyPolicy: 'politique de confidentialité', support: 'Aide', supportPage: 'page Aide' },
};
