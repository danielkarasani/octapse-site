---
tags: [zhvillim]
---
# Arkitektura

Një aplikacion i vogël që e kthen një dosje fotosh në një galeri për web.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Skaneri:** kalon nëpër dosje, lexon datën e çdo fotoje.
- **Miniaturat:** një imazh 400 px për çdo foto, i ruajtur në cache sipas hash-it të skedarit.
- **Dalja:** një faqe statike, pa nevojë për server.

Problemet e njohura: [[Gabimet]]. Publikimi i radhës: [[Publikimi]].
