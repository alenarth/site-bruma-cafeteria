# Guia de Imagens — Bruma Cafeteria

Todas as imagens ficam em `/build/assets/img/`. Não há mais placeholders: todas as fotos de conteúdo são de banco de imagens e devem ser trocadas pelas fotos reais do cliente quando chegarem, **mantendo o mesmo nome de arquivo, o mesmo tamanho em pixels e o formato WebP**. Assim nada no HTML precisa mudar.

Cada foto de conteúdo existe em 2 tamanhos (versão grande para desktop e versão menor para celular, servidas via `srcset`). Ao receber uma foto real, gere as duas versões a partir do mesmo original.

| Arquivo | Seção | Tamanho | Formato | Peso máx | Status | Descrição |
|---------|-------|---------|---------|----------|--------|-----------|
| favicon.svg | Head | 64x64 | SVG | 2KB | Pronto | Ícone da aba: xícara em linha marrom sobre fundo creme (versão simplificada da logo) |
| favicon.png | Head | 48x48 | PNG | 10KB | Pronto | Fallback do favicon: xícara recortada da logo sobre fundo creme |
| apple-touch-icon.png | Head | 180x180 | PNG | 20KB | Pronto | Ícone para iPhone e iPad: xícara da logo sobre fundo creme |
| og-image.jpg | Head (Open Graph) | 1200x630 | JPG | 150KB | Pronto | Compartilhamento social: logo + "Bruma Cafeteria" + slogan "O tempo certo de cada grão." |
| logo.png | Schema (dados estruturados) | 403x512 | PNG | 100KB | Pronto | Logo vertical completa com fundo transparente (caminho definido no projeto.yaml) |
| logo-horizontal.webp | Header e 404 | 322x112 (exibida a 161x56) | WebP | 20KB | Pronto | Logo horizontal marrom: xícara à esquerda + BRUMA / CAFETERIA à direita, fundo transparente |
| logo-horizontal-clara.webp | Footer | 322x112 (exibida a 161x56) | WebP | 20KB | Pronto | Mesma logo horizontal em creme, para o fundo marrom do rodapé |
| hero-1600.webp | Hero | 1600x1000 | WebP | 200KB | Foto de banco (43 KB) | Cappuccino com latte art em tábua de madeira com biscoitos, grãos, canela e anis-estrelado. Origem: `fotos/hero-cafe-tabua.jpg`, **espelhada na horizontal** para a xícara ficar à direita, longe do texto. No celular o enquadramento é deslocado para a direita (70%) para mostrar a xícara |
| hero-800.webp | Hero | 800x500 | WebP | 80KB | Foto de banco (18 KB) | Mesma foto do hero, versão celular |
| sobre-900.webp | Quem Somos | 900x760 | WebP | 150KB | Foto de banco (58 KB) | Salão vazio com cadeiras de madeira, mesas redondas e banco em couro caramelo. Origem: `fotos/sobre-salao.jpg`. O selo "Torra própria" cobre o canto inferior direito. Ideal trocar por foto real do salão ou da torrefação |
| sobre-500.webp | Quem Somos | 500x422 | WebP | 60KB | Foto de banco (26 KB) | Mesma foto, versão celular |
| servico-1-900.webp | Serviços (card 1) | 900x600 | WebP | 150KB | Foto de banco (32 KB) | Latte em camadas em copo de vidro. Origem: `fotos/servico-1-latte-copo.jpg` |
| servico-1-500.webp | Serviços (card 1) | 500x333 | WebP | 60KB | Foto de banco (15 KB) | Mesma foto, versão celular |
| servico-2-900.webp | Serviços (card 2) | 900x600 | WebP | 150KB | Foto de banco (28 KB) | Cafeteira italiana e caneca. Origem: `fotos/servico-2-cafeteira-caneca.jpg`. Ideal trocar por foto real dos pacotes de 250g e 500g |
| servico-2-500.webp | Serviços (card 2) | 500x333 | WebP | 60KB | Foto de banco (13 KB) | Mesma foto, versão celular |
| servico-3-900.webp | Serviços (card 3) | 900x600 | WebP | 150KB | Foto de banco (39 KB) | Panquecas com creme, coco e nozes, café com leite ao fundo. Origem: `fotos/servico-3-panquecas.jpg`, com a borda direita cortada para tirar um letreiro de outra marca. Ideal trocar por foto real dos pães de fermentação natural |
| servico-3-500.webp | Serviços (card 3) | 500x333 | WebP | 60KB | Foto de banco (18 KB) | Mesma foto, versão celular |
| servico-4-900.webp | Serviços (card 4) | 900x600 | WebP | 150KB | Foto de banco (71 KB) | Mesa vista de cima com xícaras de café e doces variados (recorte horizontal da foto vertical). Origem: `fotos/servico-4-doces-cafe.jpg`. Ideal trocar por foto real de uma cesta ou kit montado pela Bruma |
| servico-4-500.webp | Serviços (card 4) | 500x333 | WebP | 60KB | Foto de banco (28 KB) | Mesma foto, versão celular |
| contato-1600.webp | CTA Final / Contato (fundo) | 1600x900 | WebP | 200KB | Foto de banco (33 KB) | Salão com pessoas trabalhando em mesas. Origem: `fotos/contato-salao-pessoas.jpg`. **Desfocada de propósito**: fica atrás de um véu marrom, o desfoque deixa o texto mais legível e esconde rostos e estampas de outra marca. Ideal trocar por foto real da fachada ou do salão |
| contato-800.webp | CTA Final / Contato (fundo) | 800x450 | WebP | 80KB | Foto de banco (15 KB) | Mesma foto, versão celular |
| mapa-placeholder.webp | Área de Atuação | 800x450 | WebP | 100KB | Opcional, não usado | Hoje o espaço do mapa (antes do consentimento) é um bloco em CSS com o endereço e o botão "Carregar mapa do Google". Se quiser uma imagem estática do mapa, crie a partir de um print próprio (não use a API de mapas estáticos do Google, que faria requisição externa) e avise para incluir no HTML |

## Fotos originais

Os arquivos originais (1920px, JPG) ficam em `00-materiais-cliente/fotos/`, renomeados pelo uso no site. Eles vieram de bancos de imagem (os nomes originais indicam Pixabay): `grafmex-coffee-3120750` (hero), `tianya1223-cafe-5635015` (quem somos), `pexels-cappuccino-1869731` (card 1), `fancycrave1-coffee-819362` (card 2), `sklostudio-pancakes-5989136` (card 3), `karriezhu-cake-1589012` (card 4) e `uh_yeah_20101995-space-4660847` (fundo do contato). A pasta `fotos/nao-usadas/` guarda as fotos que saíram do site (`jessicakwok-coffee-5037804` foi excluída a pedido; `engin_akyurt-coffee-5589036` e `24457758-sweets-6851675` estão lá). Guarde essa lista caso precise comprovar a origem e a licença.

**Fotos de banco não mostram a Bruma de verdade.** Os textos alternativos descrevem o que aparece na foto, sem dizer que é o salão da Bruma. Quando chegarem fotos reais, gere as versões com os mesmos nomes e atualize os `alt`.

## Observações

- **Depoimentos:** os avatares são círculos com a inicial do nome (M, L, F), feitos em CSS. Não há fotos de clientes; só use foto real com autorização expressa da pessoa.
- **Textos alternativos (alt):** já descrevem a foto final esperada em cada posição. Se a foto real mostrar outra coisa, ajuste o `alt` correspondente no `index.html`.
- **Conversão:** use qualidade WebP entre 70 e 80. Se a foto passar do peso máximo, reduza a qualidade antes de reduzir as dimensões.
- **Logo:** os arquivos originais (`logo.png` e `logo_sem_fundo.png`, 2000x2000) estão em `04-referencia-visual/`. Pela estrutura padrão, eles deveriam ficar nesta pasta (`00-materiais-cliente`).
