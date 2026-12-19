---
tags: [dev]
---
# Architecture

A small app that turns a folder of photos into a web gallery.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner:** walks the folder, reads the date from each photo.
- **Thumbnails:** one 400 px image per photo, cached by file hash.
- **Output:** one static page, no server needed.

Known problems: [[Bugs]]. Next release: [[Release]].
