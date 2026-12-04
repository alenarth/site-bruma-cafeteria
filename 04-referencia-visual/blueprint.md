# Blueprint Visual — Referência AquaClean (One Page)

> **Fonte analisada:** `04-referencia-visual/homepage.json` (exportação Elementor, template "AquaClean", `template_type: single-home`, `wp_page_template: elementor_header_footer`).
> **Site de destino:** one page (`index.html`), Bruma Cafeteria.
> **Escopo:** descrição fiel da estrutura da referência. Não há código nem sugestões de melhoria.

**Observações sobre a fonte**

- O arquivo contém apenas o **corpo da página**: 12 seções (containers de nível superior). **Header e footer não estão no JSON.** O template `elementor_header_footer` usa o cabeçalho e o rodapé do tema, que ficam em outro arquivo.
- As cores do JSON apontam para **cores globais do kit Elementor** (`globals/colors?id=...`), e os valores desse kit não vêm na exportação. Os hexadecimais abaixo são os valores literais gravados junto às referências globais. Algumas cores globais aparecem só pelo ID, sem valor (indicadas como "valor não exportado").
- Os arquivos `logo.png` e `logo_sem_fundo.png` nesta pasta são a logo da Bruma Cafeteria (material do cliente), não parte da referência visual.

---

## 1. Ordem Exata das Seções (de cima para baixo)

| # | Seção da referência | Tipo | Fundo |
| :-- | :-- | :-- | :-- |
| H | **Header** | Não presente no arquivo | — |
| S1 | Hero "Cleaning Your Way, Anytime, Anywhere." | Hero com slideshow de fundo | 4 fotos em slideshow + overlay gradiente escuro |
| S2 | Barra de agendamento flutuante | Card horizontal sobreposto ao hero (contatos + formulário) | Card branco com sombra; coluna esquerda com foto |
| S3 | "Who we are": "Driven by Excellence" | Texto + imagem em 2 colunas, com selo circular | Padrão (sem fundo definido) |
| S4 | "Trusted world-class brands…" | Faixa de logos | Cor global (valor não exportado) |
| S5 | "Our Value": "Because Your Car Deserves the Best." | Banner de texto centralizado | Foto de fundo + overlay de cor |
| S6 | Colagem de imagens + depoimento + contatos | 2 colunas: mosaico de imagens/card de depoimento e texto | Padrão, com borda inferior de 1px |
| S7 | "Our Services" | Grade de cards (imagem + ícone + texto + botão) | Cor global (valor não exportado) |
| S8 | "How it works" | Passo a passo em flip boxes circulares | Cinza-claro + imagem de linha tracejada |
| S9 | "Making Every Drive Memorable." | CTA com vídeo em popup | Foto de fundo + overlay escuro; caixa translúcida |
| S10 | "WHY CHOOSE US" | Grade de cards com ícone (diferenciais) | Cor global (valor não exportado) |
| S11 | "Testimonial": "Client Feedback & Reviews" | Carrossel de depoimentos | Imagem de bolhas + overlay gradiente claro |
| S12 | "Join Our Loyalty Program…" | CTA final com imagem de fundo | Foto de fundo + overlay escuro |
| F | **Footer** | Não presente no arquivo | — |

---

## 2. Estrutura Detalhada por Seção

### S1 — Hero
- **Tipo:** hero com slideshow de fundo.
- **Mídia:** slideshow de **4 fotos** em largura total, `background-size: cover`, centralizadas, com efeito **Ken Burns** (zoom lento) e carregamento preguiçoso.
- **Overlay:** gradiente de 135°, de `#080C14` (opaco) para `#080C14` com cerca de 10% de opacidade.
- **Conteúdo:** uma coluna à esquerda, com **50% da largura** no desktop e 65% no tablet:
  1. Título **H1** em branco.
  2. Parágrafo de apoio (div) em branco.
  3. **1 botão** ("Discover more"): fundo branco, texto verde-acinzentado escuro `#4A6058`, hover com fundo `#7D8D87`.
- **Espaçamento:** padding de 7em no topo e 10em embaixo no desktop, 5em/7em no tablet e 2em/7em no mobile. A folga maior embaixo abre espaço para o card de S2, que se sobrepõe ao hero.

### S2 — Barra de Agendamento Flutuante
- **Tipo:** card horizontal **sobreposto à base do hero** (margem superior negativa de −6em).
- **Card:** fundo claro, cantos de **15px**, sombra, sem padding interno e duas colunas:
  - **Coluna esquerda (35%):** foto de fundo e **2 icon-boxes** empilhados (ícone em círculo "stacked" à esquerda, título e descrição): telefone e e-mail.
  - **Coluna direita (65%):** **formulário** com 5 campos (Nome, Telefone, Serviço em lista, Data, Hora), cada um com 33% de largura, e botão "Booking Now!" com 33% de largura. Campos em formato **pílula** (raio de 30px).
- **Tablet:** as duas colunas ficam com 50% cada.

### S3 — Quem Somos ("Who we are")
- **Tipo:** texto + imagem em 2 colunas.
- **Coluna esquerda (45%):**
  1. Rótulo/eyebrow **H6** ("Who we are").
  2. Título **H2**.
  3. Parágrafo (div).
  4. **Divisor** horizontal.
  5. **2 icon-boxes** (ícone em círculo à esquerda, título e descrição).
- **Coluna direita (55%):**
  - **1 imagem** com 100% de largura, **550px de altura** (275px no mobile) e cantos de **15px**.
  - **Selo circular sobreposto** (widget call-to-action) em posição absoluta no canto inferior direito, saindo da imagem (deslocamento de −21px): círculo de 200px (150px no mobile) com número grande ("15+") e legenda ("Years of Experience"), com sombra.
- **Espaçamento:** padding vertical de 7em.

### S4 — Faixa de Logos
- **Tipo:** faixa de logos de marcas parceiras.
- **Conteúdo:**
  - Título **H2** centralizado, dentro de caixa de **600px**.
  - **7 logos** (SVG) em linha com quebra, centralizados, cada um com cerca de 19% de largura (23% no tablet, 45% no mobile), **70px de altura** (49px tablet / 42px mobile), padding de 14px, fundo próprio e cantos de **7px**.
- **Espaçamento:** padding de 3em no topo e 5em embaixo.

### S5 — Banner "Our Value"
- **Tipo:** banner de texto centralizado sobre imagem.
- **Mídia:** foto de fundo em largura total, centralizada, com overlay de cor (cor global, valor não exportado).
- **Conteúdo:** caixa estreita (**600px**), centralizada: eyebrow **H6**, título **H2** e parágrafo (text-editor vazio no arquivo), tudo centralizado e em branco.
- **Espaçamento:** padding vertical de 7em.

### S6 — Mosaico de Imagens + Depoimento + Contatos
- **Tipo:** 2 colunas: composição visual à esquerda, texto à direita.
- **Coluna esquerda (50%)**, com duas subcolunas de 48%:
  - **Subcoluna 1:** 1 imagem alta (**500px**, 200px no mobile) com cantos de **15px**.
  - **Subcoluna 2:** 1 imagem baixa (**240px**) com cantos de **15px** e, abaixo dela, um **card de depoimento flutuante** que avança sobre a subcoluna vizinha (margem esquerda de −5em, largura de 135%). O card tem cantos de 15px, sombra e padding de 2em e contém:
    - avaliação em **estrelas** (4 de 5, 25px);
    - citação com **borda esquerda de 5px** colorida;
    - nome e cargo do autor.
- **Coluna direita (50%):** título **H2**, parágrafo, **2 icon-boxes** de contato (ícone de telefone em círculo à esquerda, título e número) e **1 botão** ("Discover more").
- **Mobile:** as imagens ocupam 100% da largura e o card perde a margem negativa.
- **Espaçamento:** padding de 7em no topo e 5em embaixo; borda inferior de 1px.

### S7 — Serviços ("Our Services")
- **Tipo:** grade de cards.
- **Cabeçalho:** caixa de **600px** centralizada com eyebrow **H6**, título **H2** centralizado e parágrafo centralizado.
- **Grade:** **6 cards**, 3 por linha (32% cada) no desktop, 2 por linha (49%) no tablet, com gap de 14px.
- **Estrutura de cada card:**
  1. **Imagem no topo**, largura total do card, **250px de altura** (200px tablet / 175px mobile).
  2. **Ícone circular sobreposto:** em posição absoluta, sobe 42px sobre a borda inferior da imagem e fica a 21px da esquerda, com fundo sólido e sombra.
  3. Título **H3**.
  4. Descrição (div).
  5. Botão pequeno (xs) "Learn more" com **seta à direita**.
- **Estilo do card:** fundo branco, cantos de **15px**, sombra, padding de 3em/2em/2em no bloco de texto.
- **Espaçamento:** padding de 5em no topo e 7em embaixo.

### S8 — Como Funciona ("How it works")
- **Tipo:** passo a passo em **flip boxes** (cartões que giram em 3D no hover).
- **Cabeçalho:** caixa de **600px** centralizada com eyebrow **H6** e título **H2**.
- **Conteúdo:** **4 flip boxes circulares** (raio de 50%), cada um com **300px × 300px**, distribuídos com espaço entre eles (centralizados no tablet):
  - **Frente:** ícone em círculo, rótulo ("Step 1"…"Step 4") e nome do passo (fonte Outfit 500). Fundo em gradiente de `#97C6C2` para `#E9E9E9`, com imagem de placeholder.
  - **Verso:** título, descrição e botão com cantos de 21px. Fundo em gradiente de 183° em tons de verde-água.
- **Fundo da seção:** cinza-claro `#E9E9E9` com imagem de **linha tracejada** centralizada ligando os passos.
- **Espaçamento:** padding de 5em no topo e 7em embaixo.

### S9 — CTA com Vídeo
- **Tipo:** CTA centralizado com botão de vídeo em popup.
- **Mídia:** foto de fundo em largura total com overlay `#080C14`.
- **Conteúdo:** caixa central de **720px** (500px no tablet), fundo `#080C14` com 50% de opacidade, cantos de **14px** e padding de 3em, com:
  1. Botão circular de play (100×100px, efeito de brilho, abre vídeo do YouTube em popup).
  2. Título **H2** centralizado em branco.
  3. Parágrafo centralizado.
  4. **1 botão** ("Book Now") centralizado, com seta à direita.
- **Espaçamento:** padding vertical de 7em.

### S10 — Diferenciais ("WHY CHOOSE US")
- **Tipo:** grade de cards com ícone.
- **Cabeçalho:** caixa de **600px** centralizada com eyebrow **H6** em caixa alta e título **H2** centralizado.
- **Grade:** **6 cards**, 3 por linha (32%) no desktop, 2 por linha (49%) no tablet, com gap de 21px.
- **Estrutura de cada card:** 1 icon-box com **ícone grande (42px) à esquerda**, título e descrição. O ícone muda de cor no hover (`#4A6058` → `#7D8D87`).
- **Estilo do card:** fundo sólido, cantos de **15px** (7px no mobile), padding de 2em, sem imagem.
- **Espaçamento:** padding de 5em no topo e 7em embaixo.

### S11 — Depoimentos ("Testimonial")
- **Tipo:** carrossel de depoimentos.
- **Cabeçalho:** caixa de **600px** com eyebrow **H6**, título **H2** (centralizado no mobile) e **estrelas** (4 de 5, 35px).
- **Carrossel:** **3 depoimentos**, 3 visíveis por vez no desktop e 2 no tablet, layout "imagem acima":
  - avatar circular de 70px com borda de 5px;
  - texto do depoimento;
  - nome e cidade.
- **Estilo do slide:** fundo `#E9E9E9`, cantos de **15px**, padding de 3%. Paginação por pontos (10px).
- **Fundo da seção:** imagem de bolhas com overlay em gradiente claro (`#F6F7FB` com 95% de opacidade → `#F6F7FB`, parada em 75%).
- **Espaçamento:** padding de 5em no topo e 7em embaixo.

### S12 — CTA Final ("Join Our Loyalty Program")
- **Tipo:** CTA com imagem de fundo.
- **Mídia:** foto de fundo em largura total com overlay escuro (`#080C14`).
- **Conteúdo:** uma coluna de **50%** **alinhada à direita** (`align-items: flex-end`):
  1. Título **H2** em branco (fonte Outfit, 31px, peso 600, entrelinha 1,3).
  2. Parágrafo de apoio.
  3. **1 botão** ("Discover More") alinhado à esquerda: fundo branco, texto `#4A6058`, hover `#7D8D87`.
- **Espaçamento:** padding vertical de 7em.

---

## 3. Header

**Não está presente na referência.** O `homepage.json` não contém header. O template usa o cabeçalho do tema (`elementor_header_footer`), exportado separadamente.

| Item | Situação na referência |
| :-- | :-- |
| Logo | Não identificável no arquivo |
| Menu | Não identificável no arquivo |
| Botão CTA | Não identificável no arquivo |
| Fixo (sticky) | Não identificável no arquivo |
| Mobile (hamburger) | Não identificável no arquivo |

O único indício indireto é o padding superior do hero (7em no desktop, 2em no mobile), que deixa espaço acima do H1.

---

## 4. Footer

**Não está presente na referência.** O `homepage.json` termina na seção S12 (CTA final). Elementos e ordem do rodapé não são identificáveis nesta fonte.

---

## 5. Estilo Visual Identificado

### 5.1 Cores predominantes

| Papel observado | Hex | Onde aparece |
| :-- | :-- | :-- |
| Escuro de overlay | `#080C14` | Overlay do hero (gradiente de 135°), S9 (50% de opacidade), S12 |
| Destaque principal (verde-acinzentado escuro) | `#4A6058` | Texto de botões, ícones, fundos de ícones circulares (cor global mais usada) |
| Hover (verde-acinzentado médio) | `#7D8D87` | Fundo dos botões e ícones no hover, paginação ativa |
| Acento (verde-água) | `#97C6C2` | Flip boxes, cor dos nomes nos depoimentos, borda da citação |
| Cinza-claro | `#E9E9E9` | Fundo da seção S8, slides de depoimento, gradiente dos flip boxes |
| Branco | `#FFFFFF` | Texto sobre fundos escuros, fundo de botões e cards |
| Off-white azulado | `#F6F7FB` | Overlay do fundo da seção de depoimentos |
| Outras cores globais | — | Fundos de S4, S7 e S10, cor dos divisores, overlay de S5: valores não exportados |

**Padrão geral:** seções que alternam entre fundos claros/neutros e seções com **foto em largura total e overlay escuro** (S1, S5, S9, S12). O acento é frio (verde-acinzentado e verde-água).

### 5.2 Tipografia
- **Família identificada:** **Outfit**, sem serifa geométrica (únicos valores literais no arquivo). As demais tipografias vêm de presets globais cujo valor não foi exportado.
- **Pesos observados:** 500 (rótulos dos flip boxes) e 600 (título do CTA final).
- **Hierarquia recorrente:**
  - **Eyebrow H6** curto acima de cada título de seção ("Who we are", "Our Services", "How it works", "WHY CHOOSE US", "Testimonial");
  - **H2** como título de seção;
  - **H3** para títulos dos cards de serviço;
  - corpo de texto em `div`/parágrafo.
- **Um único H1**, no hero.

### 5.3 Espaçamento entre seções
- **Padding vertical das seções:** **5em a 7em** (topo 5–7em, base 5–7em). O hero tem 7em/10em.
- **Cabeçalhos de seção:** caixa de **600px** centralizada, padding de 2em.
- **Gaps de grade:** 14px (serviços) e 21px (diferenciais).
- **Padding interno de cards:** 2em (3em no topo dos cards de serviço, por causa do ícone sobreposto).

### 5.4 Cards
- Cantos de **15px** como padrão (7px nos logos e nos cards de diferenciais no mobile; 14px na caixa do vídeo).
- **Sombra** nos cards de serviço, na barra flutuante, no card de depoimento e nos ícones/selos circulares.
- **Ícones circulares** ("stacked"), em geral em `#4A6058`, com fundo branco ou ícone branco.
- **Elementos sobrepostos:** ícone saindo da imagem do card (S7), selo circular saindo da foto (S3), card de depoimento invadindo a coluna vizinha (S6), barra invadindo o hero (S2).

### 5.5 Botões e CTAs
- **Botão principal (md):** fundo branco, texto `#4A6058`, hover com fundo `#7D8D87`. Usado no hero, S6, S9 e S12.
- **Botão de card (xs):** "Learn more" com **ícone de seta à direita**.
- **Botões dos flip boxes:** cantos de 21px, sem borda.
- **Formulário:** campos em pílula (30px); botão de envio na mesma linha dos campos.
- **Botão de vídeo:** circular, 100×100px, com brilho.
- **Frequência:** em média 1 CTA por seção; o hero tem 1 botão único.

### 5.6 Tratamento de imagens
- **Largura total como fundo**, com overlay: hero (slideshow + Ken Burns + gradiente), S5, S9 e S12 (overlay sólido escuro).
- **Imagens de conteúdo com cantos de 15px:** S3, S6 e topo dos cards de S7 (o card de S7 arredonda o conjunto).
- **Alturas fixas** com corte (cover): 550px (S3), 500px e 240px (S6), 250px (cards de S7), com reduções no tablet e no mobile.
- **Imagens decorativas de fundo:** linha tracejada (S8) e bolhas (S11).
- **Avatares circulares** com borda grossa (5px) nos depoimentos.
- **Logos** pequenos sobre fundo próprio com cantos de 7px (S4).

### 5.7 Comportamento responsivo observado
- Grades de 3 colunas (32%) passam a 2 (49%) no tablet; no mobile, coluna única (padrão do Elementor).
- O carrossel de depoimentos mostra 3 slides no desktop e 2 no tablet.
- A coluna de texto do hero passa de 50% para 65% no tablet.
- Alturas de imagem reduzidas no tablet e no mobile.
- No mobile, margens negativas de sobreposição são removidas (card de depoimento de S6).

---

## 6. Mapa Copy → Referência

Ordem conforme `03-copy/copy-site.md`.

| # | Seção da copy | Âncora (copy) | Conteúdo da copy | Modelo visual na referência | Correspondência |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1 | Hero | `#hero` | H1, subtítulo, 2 CTAs (WhatsApp + âncora), texto de apoio | **S1: Hero** (slideshow + overlay + coluna de 50% à esquerda) | Direta. A referência tem 1 botão; a copy tem 2 CTAs + texto de apoio |
| 2 | Barra de Credibilidade | `#credibilidade` | 4 itens curtos (nota, avaliações, torra, Wi-Fi) | **S2: Barra flutuante** sobreposta ao hero (card de 15px com icon-boxes) | Mais parecida. Mesma posição e formato de faixa; a referência usa contatos + formulário, a copy usa 4 itens informativos |
| 3 | Quem Somos | `#sobre` | H2, 3 parágrafos, 1 CTA | **S3: "Who we are"** (texto à esquerda + imagem com selo circular à direita) | Direta. A referência inclui eyebrow, divisor e 2 icon-boxes |
| 4 | Serviços | `#servicos` | H2, 4 cards (H3 + texto + CTA WhatsApp), frase de fechamento + CTA geral | **S7: "Our Services"** (cards com imagem, ícone sobreposto, H3, texto e botão com seta) | Direta. A referência tem 6 cards; a copy tem 4 |
| 5 | Benefícios / Por que nos escolher | `#beneficios` | H2, 5 itens (título + descrição) | **S10: "WHY CHOOSE US"** (cards com ícone à esquerda) | Direta. A referência tem 6 cards; a copy tem 5 itens |
| 6 | Como Funciona | `#como-funciona` | H2, 3 passos numerados | **S8: "How it works"** (flip boxes circulares + linha tracejada) | Direta. A referência tem 4 passos; a copy tem 3 |
| 7 | Depoimentos | `#depoimentos` | H2, 3 depoimentos + CTA para o Google | **S11: "Testimonial"** (carrossel de 3 slides + estrelas no cabeçalho) | Direta. Mesmo número de depoimentos (3) |
| 8 | SEO Local / Área de Atuação | `#area-atuacao` | H2, parágrafo, endereço, horário, telefone, WhatsApp, mapa | **S6: Mosaico + contatos** (2 colunas: visual à esquerda; texto + icon-boxes de contato à direita) | Mais parecida. A referência não tem mapa; o bloco de imagens ocupa o lugar equivalente |
| 9 | FAQ | `#faq` | H2, 9 perguntas e respostas | **S10: cabeçalho centralizado de 600px + grade de cards de 15px** | Mais parecida. A referência não tem accordion nem FAQ |
| 10 | CTA Final / Contato | `#contato` | H2, parágrafo, 2 botões (WhatsApp + ligar), texto de apoio, NAP, horário | **S12: "Join Our Loyalty Program"** (imagem de fundo + overlay + coluna de 50% com H2, texto e botão) | Direta na função. A referência tem 1 botão e não tem bloco de NAP |
| 11 | Footer | — | Logo, navegação (4 links), contato, redes sociais, horário, links legais, copyright, crédito | **Sem equivalente:** o footer não está no arquivo de referência | Sem modelo na fonte |

**Seções da referência sem correspondente na copy:** S4 (faixa de logos), S5 (banner "Our Value") e S9 (CTA com vídeo).
