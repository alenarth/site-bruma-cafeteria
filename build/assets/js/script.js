/* Bruma Cafeteria — banner de cookies (LGPD), mapa sob consentimento e menu mobile.
   O site funciona sem este arquivo: ele só acrescenta comportamento. */
(function () {
  'use strict';

  var CHAVE = 'bruma_consentimento';
  var VERSAO = 1;
  var VALIDADE = 365 * 864e5; // 12 meses: depois disso a escolha é pedida de novo
  var raiz = document.documentElement;

  var CATEGORIAS = [
    ['necessarios', 'Necessários', 'Guardam a sua escolha de cookies. Sempre ativos.'],
    ['funcionais', 'Funcionais', 'Permitem exibir o mapa do Google na seção de localização.'],
    ['estatisticas', 'Estatísticas', 'Reservado para medição de audiência. Nenhuma ferramenta ativa hoje.'],
    ['marketing', 'Marketing', 'Reservado para anúncios. Nenhuma ferramenta ativa hoje.']
  ];

  function ler() {
    try {
      var c = JSON.parse(localStorage.getItem(CHAVE));
      if (c && c.versao === VERSAO && Date.now() - new Date(c.data).getTime() < VALIDADE) return c;
    } catch (e) {}
    return null;
  }

  function salvar(cat) {
    var c = {
      versao: VERSAO,
      data: new Date().toISOString(),
      categorias: { necessarios: true, funcionais: !!cat.funcionais, estatisticas: !!cat.estatisticas, marketing: !!cat.marketing }
    };
    try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) {}
    aplicar(c);
    fechar();
  }

  /* ---------- Mapa do Google: só entra na página com consentimento ---------- */
  var mapa = document.querySelector('[data-mapa]');

  function carregarMapa() {
    if (!mapa || mapa.querySelector('iframe')) return;
    var f = document.createElement('iframe');
    f.src = mapa.getAttribute('data-src');
    f.title = mapa.getAttribute('data-titulo');
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    mapa.appendChild(f);
    mapa.classList.add('mapa-carregado');
  }

  function removerMapa() {
    if (!mapa) return;
    var f = mapa.querySelector('iframe');
    if (f) f.remove();
    mapa.classList.remove('mapa-carregado');
  }

  function aplicar(c) {
    if (c.categorias.funcionais) carregarMapa(); else removerMapa();
  }

  if (mapa) {
    mapa.querySelectorAll('[data-carregar-mapa],[data-carregar-mapa-aviso]').forEach(function (el) { el.hidden = false; });
    mapa.querySelector('[data-carregar-mapa]').addEventListener('click', function () {
      var atual = ler();
      var cat = atual ? atual.categorias : {};
      cat.funcionais = true; // o clique vale como consentimento para esta finalidade
      salvar(cat);
    });
  }

  /* ---------- Banner em dois níveis ---------- */
  var banner;

  function criar() {
    var itens = CATEGORIAS.map(function (c) {
      var travado = c[0] === 'necessarios';
      return '<div class="cookies-categoria"><div><strong>' + c[1] + '</strong><span>' + c[2] + '</span></div>' +
        '<label class="interruptor-rotulo"><span class="sr-only">' + c[1] + '</span>' +
        '<input class="interruptor" type="checkbox" name="' + c[0] + '"' + (travado ? ' checked disabled' : '') + '></label></div>';
    }).join('');

    banner = document.createElement('div');
    banner.className = 'cookies';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Aviso de cookies');
    banner.hidden = true;
    banner.innerHTML =
      '<div class="container cookies-conteudo" data-nivel="1">' +
        '<p><strong>Este site usa cookies.</strong> Usamos cookies necessários para guardar a sua escolha e, se você permitir, cookies funcionais para exibir o mapa do Google. Saiba mais na <a href="/privacidade.html">Política de Privacidade</a>.</p>' +
        '<div class="cookies-botoes">' +
          '<button class="btn btn-primario" type="button" data-acao="aceitar">Aceitar todos</button>' +
          '<button class="btn btn-primario" type="button" data-acao="rejeitar">Rejeitar todos</button>' +
          '<button class="btn btn-primario" type="button" data-acao="personalizar">Personalizar</button>' +
        '</div>' +
      '</div>' +
      '<div class="container cookies-conteudo" data-nivel="2" tabindex="-1" hidden>' +
        '<p><strong>Preferências de cookies</strong><br>Escolha quais categorias você permite. Você pode mudar isso quando quiser em "Gerenciar cookies", no rodapé.</p>' +
        itens +
        '<div class="cookies-botoes">' +
          '<button class="btn btn-primario" type="button" data-acao="salvar">Salvar preferências</button>' +
          '<button class="btn btn-primario" type="button" data-acao="aceitar">Aceitar todos</button>' +
          '<button class="btn btn-primario" type="button" data-acao="rejeitar">Rejeitar todos</button>' +
        '</div>' +
      '</div>';

    banner.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-acao]');
      if (!b) return;
      var acao = b.getAttribute('data-acao');
      if (acao === 'aceitar') salvar({ funcionais: true, estatisticas: true, marketing: true });
      else if (acao === 'rejeitar') salvar({});
      else if (acao === 'personalizar') abrir(2);
      else if (acao === 'salvar') {
        var cat = {};
        banner.querySelectorAll('input[name]').forEach(function (i) { cat[i.name] = i.checked; });
        salvar(cat);
      }
    });

    document.body.appendChild(banner);
    if ('ResizeObserver' in window) new ResizeObserver(ajustarAltura).observe(banner);
  }

  function abrir(nivel) {
    if (!banner) criar();
    var n1 = banner.querySelector('[data-nivel="1"]');
    var n2 = banner.querySelector('[data-nivel="2"]');
    n1.hidden = nivel !== 1;
    n2.hidden = nivel !== 2;
    if (nivel === 2) {
      var atual = ler();
      banner.querySelectorAll('input[name]:not([disabled])').forEach(function (i) {
        i.checked = !!(atual && atual.categorias[i.name]);
      });
    }
    banner.hidden = false;
    ajustarAltura();
    if (nivel === 2) n2.focus();
  }

  function fechar() {
    if (banner) banner.hidden = true;
    ajustarAltura();
  }

  // Sobe o botão flutuante do WhatsApp enquanto o banner estiver aberto
  function ajustarAltura() {
    var h = banner && !banner.hidden ? banner.offsetHeight : 0;
    raiz.style.setProperty('--banner-altura', h + 'px');
  }

  document.querySelectorAll('[data-gerenciar-cookies]').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { abrir(2); });
  });

  var consentimento = ler();
  if (consentimento) aplicar(consentimento); else abrir(1);

  /* ---------- Menu mobile ---------- */
  var menu = document.querySelector('.menu-mobile');
  if (menu) {
    var resumo = menu.querySelector('summary');
    menu.addEventListener('toggle', function () {
      resumo.setAttribute('aria-label', menu.open ? 'Fechar menu' : 'Abrir menu');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.open = false; });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && menu.open) { menu.open = false; resumo.focus(); }
    });
  }
})();
