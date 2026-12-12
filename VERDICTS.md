# Test verdicts

- Bounding box e margem: PASS — encontra os limites do conteúdo.
- Imagem vazia: PASS — devolve null.
- Limites da imagem: PASS — nunca recorta fora do canvas.
- Ruído isolado: PASS — ignora pequenos pontos afastados do desenho.
- Fundo transparente: PASS — deteta conteúdo em PNG transparente.
- Template: revisto para um operário cartoon ingénuo, com formas simples, sem linhas-guia nem texto fora da personagem.

Executar com `npm test`. Os testes são executados automaticamente em cada push para `main`.
