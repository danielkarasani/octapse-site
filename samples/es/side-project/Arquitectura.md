---
tags: [dev]
---
# Arquitectura

Una pequeña aplicación que convierte una carpeta de fotos en una galería web.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Escáner:** recorre la carpeta y lee la fecha de cada foto.
- **Miniaturas:** una imagen de 400 px por foto, en caché según el hash del archivo.
- **Salida:** una sola página estática, sin servidor.

Problemas conocidos: [[Errores]]. Próxima versión: [[Lanzamiento]].
