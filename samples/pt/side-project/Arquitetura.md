---
tags: [dev]
---
# Arquitetura

Um aplicativo pequeno que transforma uma pasta de fotos numa galeria web.

```
fotos/ -> scanner -> miniaturas -> index.html
```

- **Scanner:** percorre a pasta e lê a data de cada foto.
- **Miniaturas:** uma imagem de 400 px por foto, em cache pelo hash do arquivo.
- **Saída:** uma página estática, sem precisar de servidor.

Problemas conhecidos: [[Bugs]]. Próxima versão: [[Lançamento]].
