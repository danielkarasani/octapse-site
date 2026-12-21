---
tags: [geliştirme]
---
# Mimari

Bir fotoğraf klasörünü web galerisine dönüştüren küçük bir uygulama.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Tarayıcı:** klasörü dolaşır, her fotoğrafın tarihini okur.
- **Küçük resimler:** her fotoğraf için 400 piksellik bir görsel, dosya özetine (hash) göre önbellekte tutulur.
- **Çıktı:** tek bir statik sayfa, sunucu gerekmez.

Bilinen sorunlar: [[Hatalar]]. Sonraki sürüm: [[Sürüm 0.3]].
