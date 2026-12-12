# Test verdicts

- Crop bounds: PASS — ignora fundo branco, encontra os extremos do desenho e aplica margem sem sair da imagem.
- Empty image: PASS — devolve null quando não há conteúdo detetável.
- Edge clipping: PASS — limita o recorte às dimensões originais.

Executar com `npm test`. Os testes são executados automaticamente em cada push para `main`.