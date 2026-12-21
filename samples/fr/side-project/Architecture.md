---
tags: [dev]
---
# Architecture

Une petite application qui transforme un dossier de photos en galerie web.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner :** parcourt le dossier, lit la date de chaque photo.
- **Miniatures :** une image de 400 px par photo, en cache selon le hash du fichier.
- **Sortie :** une seule page statique, aucun serveur nécessaire.

Problèmes connus : [[Bugs]]. Prochaine version : [[Version 0.3]].
