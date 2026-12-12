# Operários de Obra Vivos

Desenha, pinta e vê o teu operário ganhar vida num estaleiro de construção.

## Como usar

1. Descarrega o molde em **Descarregar molde**.
2. Imprime e pinta o operário.
3. Fotografa ou digitaliza o desenho e escolhe a imagem.
4. Carrega em **Dar vida ao operário**. O programa deteta os limites do desenho, remove as margens brancas e usa o recorte como personagem animada.
5. O operário aparece na obra, com uma escavadora, grua, alvenaria e telhado em construção.

Também podes carregar em **Ver exemplo** para ver a animação sem carregar uma imagem.

## Tecnologia

HTML, CSS e JavaScript vanilla (ES modules), Canvas 2D e testes com Node.js. Sem dependências de runtime ou processo de build. Interface responsiva para telemóvel e computador.

## Desenvolvimento e testes

Requer Node.js 22 ou superior.

```sh
npm test
```

Os testes de recorte correm em GitHub Actions em cada push e pull request para `main`.

## Deploy

O workflow `.github/workflows/deploy.yml` publica automaticamente a raiz do repositório no GitHub Pages em cada push para `main`. Em **Settings → Pages**, selecionar **GitHub Actions** como origem, se ainda não estiver configurado.

## Limitações atuais

O recorte automático foi otimizado para desenhos com fundo branco ou muito claro. O molde usa a mesma silhueta e proporções dos operários do cenário. Todos partilham a mesma escala e ciclo de movimento; ferramentas e objetos são camadas independentes da ação. A animação ainda não interpreta articulações do desenho carregado.