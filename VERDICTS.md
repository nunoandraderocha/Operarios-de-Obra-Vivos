# Test verdicts

## Recorte
- PASS — bounding box exata com margem configurável.
- PASS — imagem vazia e fundo branco/transparente não geram recorte falso.
- PASS — limites da imagem respeitados.
- PASS — poeira isolada é ignorada; componentes relevantes (a partir de 5 píxeis) separados são preservados.
- PASS — linhas finas e traços escuros são incluídos.
- PASS — dados e dimensões inválidos produzem erro explícito.
- Implementação: deteção de pixels visíveis + componentes ligados de 8 direções; o canvas de saída usa exclusivamente os limites encontrados.

## Animação e equipa
- PASS (implementação) — ciclo contínuo com requestAnimationFrame.
- PASS (implementação) — cinco operários independentes, com posições, velocidades e fases próprias.
- PASS (implementação) — ações diferenciadas: caminhar, martelar, transportar materiais, escavar e assentar tijolos.
- PASS (implementação) — desenho carregado é recortado e usado como sprite comum da equipa; ferramentas/gestos continuam visíveis.
- PENDENTE — validação visual manual em browser/telemóvel; testes unitários não simulam Canvas nem requestAnimationFrame.

Executar `npm test`. Os testes são executados automaticamente em cada push para `main`.


## Uniformização do molde e personagens
- PASS (estrutura) — molde imprimível redesenhado com a mesma silhueta, proporções e estilo visual dos operários de demonstração.
- PASS (implementação) — todos os operários usam a mesma escala, posição de pés, ciclo de balanço e movimento de corpo.
- PASS (implementação) — ferramentas e objetos são camadas de ação, separadas do sprite base.
- PENDENTE — confirmação visual no browser com um desenho real carregado.
