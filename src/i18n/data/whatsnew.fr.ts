// French strings of /fr/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by Claude.
// Address: impersonal, "vous" only where a sentence needs it, never "tu"; quotes « … »; French key names (Maj, Pg préc.).
// Terms: the app's glossary/fr.md (Aujourd’hui, À venir, Réglages, rétroliens, note du jour, palette de commandes).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Nouveautés | Octapse',
  description: 'Ce qui a changé dans chaque version d’Octapse, en mots simples.',
  kicker: 'Nouveautés',
  h1: 'Ce qui a changé, version après version.',
  ledeSimple: 'Chaque version d’Octapse en quelques phrases simples, la plus récente en premier. Passer à « Expert » en haut pour les détails.',
  ledeExpert: 'Notes de version, la plus récente en premier. Les versions de test sont des préversions pour les testeurs ; la première version publique est la v0.1.1.',
  listLabel: 'Versions',
  feed: 'Suivre les nouvelles versions dans n’importe quel lecteur de flux avec l’{link}.',
  feedLink: 'adresse du flux',
  test: 'Version de test',
  entries: {
    'v0.1.1': {
      s: [
        'La première version publique : pour Linux, Android, Windows et Mac.',
        'Nouveau depuis la dernière version de test : notes verrouillées, historique des versions, calendrier et rappels, dessins et cartes mentales.',
        'Tous les appareils n’ont pas encore été essayés. En cas de problème, merci de nous écrire.',
      ],
      e: [
        'Première version publique : app Android signée avec la clé de publication, .deb, .rpm et .AppImage pour Linux, un programme d’installation pour Windows, une app Mac pour puce Apple et Intel.',
        'Notes verrouillées, historique des versions, sauvegardes à restaurer, canevas, dessins, cartes mentales, calendrier, planificateur, rappels, graphiques et davantage de formats d’export.',
        'Vérifiée par des tests automatiques et sur des machines de test, pas encore sur un vrai téléphone, un vrai PC Windows ou au premier lancement sur un Mac privé.',
        'Pas encore sur Mac : les rappels, l’enregistrement audio, le verrouillage de l’app et l’ouverture d’une note depuis le Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'La recherche trouve un mot quels que soient ses accents ou ses majuscules : « cafe » trouve « Café », dans de nombreuses langues et écritures.',
        'Une date qui n’existe pas reçoit une petite marque au lieu d’atterrir dans la liste « Aujourd’hui ».',
        'L’enregistrement conserve les tags et commentaires que le gestionnaire de fichiers a ajoutés à un fichier.',
      ],
      e: [
        'Une seule règle de normalisation pour la recherche, le sélecteur rapide, les suggestions [[ et la recherche dans la note : accents, casse et variantes de lettres dans toutes les écritures.',
        'Les mots sont trouvés à l’intérieur de phrases en chinois, japonais, thaï, lao, khmer et birman ; deux lettres lancent une recherche par préfixe.',
        'Un renommage ou une suppression interrompu par un plantage propose son annulation à la prochaine ouverture du dossier.',
        'Une date @due(…) invalide est marquée « not a date » (pas une date) et exclue d’Aujourd’hui et d’À venir.',
        'Les dossiers réseau sont analysés à nouveau quand la fenêtre reprend le focus ; les attributs étendus des fichiers survivent à un enregistrement.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Une barre de mise en forme aussi sur ordinateur : gras, titres, listes, tableaux, images et plus encore, chacun avec son raccourci clavier.',
        'Un clavier mathématique écrit les formules à votre place, avec lettres grecques, flèches et symboles rangés en onglets.',
        'Les encadrés colorés et les surlignages s’affichent tels qu’ils ont été écrits.',
      ],
      e: [
        'Barre de mise en forme sur ordinateur avec un menu « Insert » ; raccourcis comme Ctrl+B, Ctrl+K, Ctrl+1–6, et Alt+F10 pour entrer dans la barre.',
        'Rangée maths (∑ ou Alt+=) : six onglets qui insèrent des modèles $…$ ; Tab passe au champ vide suivant.',
        'Rendu des encadrés avec icône et flèche de repli, des %%comments%%, des ==highlights== et des blocs $$ sur plusieurs lignes vides.',
        'Les fins de ligne (LF, CRLF ou mixtes) restent exactement telles quelles quand une note est modifiée.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Glisser les onglets dans l’ordre souhaité.',
        'Plus facile à lire et à utiliser sans souris : texte plus foncé, contour de focus net, lignes plus hautes avec un grand texte système.',
        'Les lecteurs d’écran nomment chaque bouton et annoncent les problèmes tout de suite.',
      ],
      e: [
        'Réorganisation des onglets par glisser, appui long ou Ctrl+Maj+Pg préc./Pg suiv.',
        'Téléphones : « Open a note by name », « All commands » (l’app est pour l’instant en anglais) et recherche limitée à un dossier.',
        'Le sélecteur rapide et les suggestions [[ trouvent aussi les alias d’une note.',
        'Passe d’accessibilité : contraste, usage complet au clavier avec focus visible, lignes qui s’agrandissent, noms et zones dynamiques pour les lecteurs d’écran.',
        'Une bibliothèque pour les adresses web mise à jour après un avis de sécurité.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'L’ajout d’images fonctionne sur Android.',
        'Les photos demandent beaucoup moins de mémoire.',
        'N’importe quel fichier peut aller dans une note, et le toucher l’ouvre dans la bonne app.',
      ],
      e: [
        'Corrige l’import d’images sur Android (la m2.12 refusait le fichier).',
        'Les images s’affichent à partir d’une copie à la taille de l’écran dans le cache de l’app ; le fichier d’origine n’est jamais modifié.',
        '![[name.png]] trouve une image dans n’importe quel dossier ; les autres fichiers s’affichent en pastilles avec nom et taille, et s’ouvrent dans l’app du système. Les programmes et les scripts ne sont jamais ouverts.',
        'Les scripts et les liens javascript: dans les notes s’affichent comme du texte et ne s’exécutent jamais.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Des images dans les notes : coller, déposer ou choisir une photo, et elle s’affiche aussitôt.',
        'Le petit point à côté d’une note indique si elle a été enregistrée, et sinon pourquoi.',
        'Démarre plus vite quand le dossier contient beaucoup de notes.',
      ],
      e: [
        'Coller, déposer ou passer par le sélecteur de photos copie le fichier sans le modifier dans un dossier des pièces jointes et écrit un lien Markdown.',
        'Les images existantes s’affichent, depuis les liens d’image Markdown et ![[…]] ; les adresses web ne sont jamais chargées.',
        'Le point d’état d’enregistrement s’explique d’un toucher ou d’un appui long.',
        'Démarrage plus rapide sur un dossier déjà indexé.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'La recherche montre chaque résultat avec sa ligne et ouvre la note directement sur ce mot.',
        'Chercher dans une note avec Ctrl+F, ou dans le menu ⋯ sur téléphone.',
        'Sur tablette et ordinateur, deux notes côte à côte.',
      ],
      e: [
        'Une ligne par résultat, avec les comptes ; une ligne ouvre la note avec le résultat sélectionné ; le retour garde la position.',
        'La recherche dans la note ignore accents et majuscules, marque et compte chaque résultat, avec ↑/↓.',
        'Volets divisés côte à côte ou en empilant (Ctrl+Alt+\\ et Ctrl+Alt+-), rétablis après un redémarrage.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Voir vers quelles notes une note renvoie, et pas seulement quelles notes renvoient vers elle.',
        'Une ligne avec une date apparaît dans « À venir » et « Aujourd’hui », même sans case à cocher.',
        'L’aide explique chaque partie de l’app.',
      ],
      e: [
        'Liens sortants à côté des rétroliens, chacun une seule fois avec son compte ; les liens vers des notes qui n’existent pas encore viennent en dernier.',
        'Les lignes datées sans case à cocher apparaissent dans À venir avant leur jour, et dans Aujourd’hui le jour même.',
        'La recherche peut déplier, étape par étape, chaque ligne correspondante d’une note.',
        'L’aide couvre l’écran d’accueil, les notes, les tâches et les dates, la note du jour et les Réglages.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Les notes s’affichent mises en forme pendant l’écriture ; la ligne en cours montre le texte brut.',
        'Les formules sont dessinées comme de vraies maths.',
        'Des onglets sur tablette et ordinateur, et les notes ouvertes reviennent après un redémarrage.',
      ],
      e: [
        'Aperçu en direct : titres, gras, liens et code sans leurs marques ; cases à cocher cliquables ; la ligne du curseur montre le Markdown.',
        '$…$ est rendu avec KaTeX, chargé seulement quand une note contient des maths ; source Markdown par note avec Ctrl+E.',
        'Barre d’onglets (Ctrl+Tab, Ctrl+W), rétablie après un redémarrage ; titres du front matter dans la liste des notes.',
        'Rétroliens, Tâches et Réglages affichent l’état de l’index ; les Réglages permettent de le reconstruire.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'La note du jour : un toucher ouvre la page du jour, et la crée la première fois.',
        'Choisir l’heure à laquelle la journée commence, pour les soirées tardives.',
      ],
      e: [
        'Note du jour depuis le bouton calendrier, Ctrl+D ou la palette de commandes ; dossier, format du nom et modèle dans les Réglages ; n’écrase jamais une note.',
        '« Day starts at » (heure de début de la journée, 00:00–06:00) pour Aujourd’hui, les boutons de date et la note du jour.',
        'Le texte de l’en-tête n’est jamais coupé, et les boutons gardent leur pleine taille tactile sur tablette.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Un onglet Tâches avec les listes Aujourd’hui et À venir ; cocher les tâches directement là.',
        'Une nouvelle icône d’app.',
        'Plus léger et plus rapide, même dans les très longues notes.',
      ],
      e: [
        'Aujourd’hui (à échéance ou en retard) et À venir ; cocher ne change que le caractère de la case (aussi Ctrl+L dans l’éditeur).',
        'Nouvelle icône d’app issue d’un dessin vectoriel, nette à toutes les tailles.',
        'Code de l’éditeur plus léger, moins d’événements d’index, moins de mémoire sur les gros dossiers, frappe rapide dans les très longs paragraphes.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'De nouvelles couleurs chaudes, et des Réglages pour le thème, la couleur d’accent et la taille du texte.',
        'La recherche montre combien de fois un mot apparaît dans chaque note.',
      ],
      e: [
        'Réglages : thème, couleur d’accent, taille du texte.',
        'La recherche montre le nombre de résultats par note et les lignes correspondantes ; l’aide résume le sujet en cours.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Les boutons affichent leur nom quand on les survole ou qu’on appuie longuement dessus.'],
      e: [
        'Infobulles au survol et au focus clavier (avec le raccourci) et à l’appui long, sans déclencher le bouton.',
        'La barre d’outils tactile agit quand le doigt se lève.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Renommer une note, et chaque lien qui y mène suit ; les notes supprimées vont dans un dossier corbeille. Les deux peuvent être annulés.',
        'De l’aide dans l’app.',
      ],
      e: [
        'Renommage avec mise à jour des liens et suppression vers .trash/, tous deux avec « Undo » ; menu par appui long, clic droit ou ⋯.',
        'Aide intégrée (? et F1) ; les rétroliens s’expliquent et s’ouvrent à la bonne ligne.',
        'm2.4.1 : la rangée des sujets d’aide n’est plus écrasée sur téléphone.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Taper [[ pour créer un lien vers une autre note, et suivre un lien d’un toucher.',
        'Une barre en bas de l’écran sur téléphone, et l’icône de l’app sur toutes les plateformes.',
      ],
      e: [
        'Suggestions de liens [[, mise en forme des liens et suivi des liens.',
        'Navigation en bas sur téléphone ; barre d’outils pour les listes, les maths, la date du jour et les échéances.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Arrivée de la recherche, des liens entre les notes et des tags.',
        'L’app s’adapte aux téléphones, aux tablettes et aux ordinateurs.',
      ],
      e: [
        'Index et navigation : recherche, rétroliens, tags, sélecteur rapide et palette de commandes.',
        'Trois classes de taille de mise en page, barre latérale masquable, barre d’outils d’édition tactile ; la nouvelle analyse affiche sa progression.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Le tout premier test : ouvrir un dossier, voir ses notes, écrire, et chaque changement s’enregistre tout seul.'],
      e: ['Première tranche : ouvrir un dossier, lister, modifier, enregistrement automatique et gestion des conflits.'],
    },
  },
  endHeadline: 'Voir ce que l’app sait faire aujourd’hui.',
  endSecondary: 'Essayer la démo interactive',
};
