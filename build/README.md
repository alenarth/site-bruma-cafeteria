# Bruma Cafeteria

Site one-page da Bruma Cafeteria, cafeteria de cafés especiais no Batel, em Curitiba/PR.

**Produção:** https://brumacafeteria.com.br

## Estrutura

```
index.html          página principal
privacidade.html    política de privacidade e cookies
404.html            página de erro
assets/css|js|img|fonts
.htaccess           HTTPS, sem www, 404, gzip e cache
sitemap.xml · robots.txt · llms.txt
```

HTML, CSS e JS puros, sem build e sem dependências externas.

## Rodar localmente

```bash
python -m http.server 8080
```

Abra http://localhost:8080.

## Publicar

Envie o conteúdo desta pasta para o `public_html` da Hostinger.

Ao alterar `style.css` ou `script.js`, aumente o `?v=` nos três HTMLs.

---

Desenvolvido por OFSTA Digital
