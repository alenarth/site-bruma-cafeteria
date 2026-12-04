# Bruma Cafeteria

> **Projeto exemplo.** A Bruma Cafeteria não existe: nome, endereço, CNPJ, telefones, avaliações e depoimentos são fictícios, criados para demonstrar o processo de criação de sites da OFSTA Digital. As fotos são de bancos de imagem gratuitos.

Site one-page de uma cafeteria de cafés especiais em Curitiba/PR.

**Demonstração:** https://brumacafeteria.offstagealen.com (não indexada pelo Google)

## Estrutura

```
index.html          página principal
privacidade.html    política de privacidade e cookies
404.html            página de erro
assets/css|js|img|fonts
.htaccess           HTTPS, sem www, 404, gzip, cache e noindex fora do domínio final
sitemap.xml · robots.txt · llms.txt
```

HTML, CSS e JS puros, sem build e sem dependências externas. O domínio `brumacafeteria.com.br`, usado em canonical, sitemap e dados estruturados, é o domínio previsto no briefing fictício.

## Rodar localmente

```bash
python -m http.server 8080
```

Abra http://localhost:8080.

## Publicar

1. Faça push na `main`.
2. Na Hostinger: hPanel → Avançado → Git → **Deploy**.

Ao alterar `style.css` ou `script.js`, aumente o `?v=` nos três HTMLs.

---

Desenvolvido por OFSTA Digital
