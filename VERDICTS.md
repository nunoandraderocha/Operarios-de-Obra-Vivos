# Test verdicts

- Bounding box e margem: PASS — encontra os limites do conteúdo.
- Imagem vazia: PASS — devolve null.
- Limites da imagem: PASS — nunca recorta fora do canvas.
- Ruído isolado: PASS — ignora pequenos pontos afastados do desenho.
- Fundo transparente: PASS — deteta conteúdo em PNG transparente.
- Cenário: revisto para plataforma lateral 2D com terreno irregular, colinas em camadas, céu vivo e elementos de construção.
- Personagens: operários pequenos, repetidos em equipa, com deslocação lateral e animação de marcha; um elemento executa trabalho com martelo.
- Validação visual: requer confirmação manual no browser; testes automatizados de recorte não validam a renderização Canvas.

Executar com `npm test`. Os testes são executados automaticamente em cada push para `main`.
