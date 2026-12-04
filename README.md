# Bruma Cafeteria

Site one-page da Bruma Cafeteria, cafeteria de cafés especiais no Batel, em Curitiba/PR.

- **Produção:** https://brumacafeteria.com.br
- **Homologação:** https://brumacafeteria.offstagealen.com (não indexada pelo Google)

## Estrutura

```
index.html          página principal
privacidade.html    política de privacidade e cookies
404.html            página de erro
assets/css|js|img|fonts
.htaccess           HTTPS, sem www, 404, gzip, cache e noindex fora da produção
sitemap.xml · robots.txt · llms.txt
```

HTML, CSS e JS puros, sem build e sem dependências externas. Este repositório contém só o site publicado; briefing, copy e fotos originais ficam fora dele.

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
