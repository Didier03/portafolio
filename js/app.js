/* Lógica de la página: idioma, tema, listas, teléfono ligado al scroll, stack, copiar correo. */
(function () {
  'use strict';
  var C = window.CONTENT;
  var root = document.documentElement;
  var body = document.body;
  var state = { lang: 'es', theme: 'dark', phase: 1, file: 'gradle' };
  var copyTimer;

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svgIcon(d, size, extra) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('width', size); s.setAttribute('height', size);
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
    s.setAttribute('stroke', extra && extra.stroke || 'currentColor');
    s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); s.appendChild(p);
    return s;
  }
  function T() { return C[state.lang]; }
  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  var SEC_ICONS = [
    'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
    'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14'
  ];
  var AI_ICONS = [
    'M4 6l5 6-5 6M12 18h8',
    'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
    'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2'
  ];
  var SHIELD = 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4';

  /* ---------- Render de listas ---------- */
  function tags(list) {
    var d = el('div', 'tags');
    list.forEach(function (t) { d.appendChild(el('span', 'tag', t)); });
    return d;
  }

  function renderSteps() {
    var t = T(), box = $('#steps'), tabs = $('#phase-tabs');
    box.textContent = ''; tabs.textContent = '';
    t.steps.forEach(function (s, i) {
      var n = i + 1, num = '0' + n;
      var a = el('article', 'step'); a.setAttribute('data-step', n);
      a.appendChild(el('span', 'num', num + ' / 03'));
      a.appendChild(el('h3', 'h3', s.title));
      a.appendChild(el('p', 'lead', s.body));
      a.appendChild(tags(s.tags));
      box.appendChild(a);
      var b = el('button', 'ptab'); b.type = 'button'; b.setAttribute('data-phase', n);
      b.appendChild(el('span', 'n', num)); b.appendChild(document.createTextNode(s.tab));
      b.addEventListener('click', function () { setPhase(n); });
      tabs.appendChild(b);
    });
    observeSteps();
    setPhase(state.phase);
  }

  function renderExp() {
    var t = T(), ol = $('#exp'); ol.textContent = '';
    t.exp.forEach(function (e, i) {
      var d = C.experience[i] || {};
      var li = el('li', 'commit');
      var node = el('span', 'node' + (i === 0 ? ' head' : '')); node.setAttribute('aria-hidden', 'true');
      node.appendChild(el('i'));
      var b = el('div', 'commit-body');
      var meta = el('div', 'cmeta mono');
      meta.appendChild(el('span', 'hash', d.hash || ''));
      if (i === 0) meta.appendChild(el('span', 'ref', 'HEAD → main'));
      meta.appendChild(el('time', null, (d.start || '') + ' — ' + (d.end || t.present)));
      b.appendChild(meta);
      b.appendChild(el('span', 'ctype mono', e.type));
      b.appendChild(el('h3', 'ctitle', e.title));
      b.appendChild(el('p', 'org', e.org));
      b.appendChild(el('p', 'lead', e.body));
      var tg = tags(e.tags); tg.style.paddingTop = '4px'; b.appendChild(tg);
      li.appendChild(node); li.appendChild(b); ol.appendChild(li);
    });
  }

  function renderItems(sel, list, icons) {
    var box = $(sel); box.textContent = '';
    list.forEach(function (s, i) {
      var it = el('div', 'item');
      var ico = el('span', 'ico'); ico.setAttribute('aria-hidden', 'true');
      ico.appendChild(svgIcon(icons[i], 20));
      var txt = el('div'); txt.appendChild(el('h3', null, s.title)); txt.appendChild(el('p', null, s.body));
      it.appendChild(ico); it.appendChild(txt); box.appendChild(it);
    });
  }

  function renderCerts() {
    var ul = $('#certs'); ul.textContent = '';
    C.certs.forEach(function (c) {
      var li = el('li'); li.appendChild(svgIcon(SHIELD, 18, { stroke: 'var(--ink)' }));
      li.appendChild(document.createTextNode(c)); ul.appendChild(li);
    });
  }

  /* ---------- Código (build.gradle / pubspec) ---------- */
  var TOK = /(\/\/.*$|#.*$|"[^"]*"|\b(?:plugins|dependencies|implementation|id)\b|^\s*[a-z_]+:)/g;
  function tokenize(line) {
    var out = [], last = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(line))) {
      if (m.index > last) out.push([line.slice(last, m.index), 'tk-p']);
      var v = m[0], c = 'tk-k';
      if (v.indexOf('//') === 0 || v.indexOf('#') === 0) c = 'tk-c';
      else if (v.charAt(0) === '"') c = 'tk-s';
      out.push([v, c]); last = m.index + v.length;
    }
    if (last < line.length) out.push([line.slice(last), 'tk-p']);
    if (!out.length) out.push([' ', 'tk-p']);
    return out;
  }
  function renderCode() {
    var t = T(), isG = state.file === 'gradle';
    var src = C.code[isG ? 'gradle' : 'pub'].map(function (l) {
      return l.replace(/%(\d)/g, function (_, n) { return t.gComment[n]; }).replace('%P', t.pubDesc);
    });
    var box = $('#code'); box.textContent = '';
    src.forEach(function (line, i) {
      var ln = el('div', 'ln'), no = el('span', 'no', String(i + 1)), tx = el('span');
      no.setAttribute('aria-hidden', 'true');
      tokenize(line).forEach(function (p) { tx.appendChild(el('span', p[1], p[0])); });
      ln.appendChild(no); ln.appendChild(tx); box.appendChild(ln);
    });
    box.setAttribute('aria-label', isG ? t.codeG : t.codeP);
    $('#term-cmd').textContent = isG ? '$ ./gradlew build' : '$ flutter pub get';
    var n = src.filter(function (l) { return l.indexOf('implementation(') > -1; }).length;
    $('#term-ok').textContent = isG ? t.okG.replace('{n}', n) : t.okP;
    $$('.ctab').forEach(function (b) {
      var on = b.getAttribute('data-file') === state.file;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
  }

  /* ---------- Teléfono / fases ---------- */
  function setPhase(n) {
    state.phase = n;
    $('#phone').setAttribute('data-phase', n);
    $$('.step').forEach(function (s) { s.classList.toggle('on', Number(s.getAttribute('data-step')) === n); });
    $$('.ptab').forEach(function (b) {
      var on = Number(b.getAttribute('data-phase')) === n;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
  }
  var io;
  function observeSteps() {
    if (!('IntersectionObserver' in window)) return;
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = Number(e.target.getAttribute('data-step'));
        if (n && n !== state.phase) setPhase(n);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-step]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- Idioma ---------- */
  function applyLang(lang, persist) {
    state.lang = lang === 'en' ? 'en' : 'es';
    var t = T();
    root.lang = state.lang;
    $$('[data-i18n]').forEach(function (n) { var v = get(t, n.getAttribute('data-i18n')); if (v != null) n.textContent = v; });
    $$('[data-i18n-aria]').forEach(function (n) { var v = get(t, n.getAttribute('data-i18n-aria')); if (v != null) n.setAttribute('aria-label', v); });
    $$('[data-i18n-alt]').forEach(function (n) { var v = get(t, n.getAttribute('data-i18n-alt')); if (v != null) n.setAttribute('alt', v); });
    document.title = t.meta.title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t.meta.description);
    var ogd = $('meta[property="og:description"]'); if (ogd) ogd.setAttribute('content', t.meta.description);
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute('content', t.meta.title);
    var ogl = $('meta[property="og:locale"]'); if (ogl) ogl.setAttribute('content', state.lang === 'en' ? 'en_US' : 'es_MX');
    $$('.seg button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    renderSteps(); renderExp(); renderItems('#sec', t.sec, SEC_ICONS); renderItems('#ai', t.ai, AI_ICONS);
    renderCode(); updateThemeLabel(); applyMessages();
    if (persist) save('lang', state.lang);
  }

  /* ---------- Mensajes predefinidos (correo y WhatsApp) ---------- */
  function applyMessages() {
    var m = T().msg;
    $$('[data-msg]').forEach(function (a) {
      var base = a.getAttribute('href').split('?')[0];
      a.setAttribute('href', a.getAttribute('data-msg') === 'wa'
        ? base + '?text=' + encodeURIComponent(m.body)
        : base + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body));
    });
  }

  /* ---------- Tema ---------- */
  function updateThemeLabel() {
    var t = T();
    $('#theme-btn').setAttribute('aria-label', state.theme === 'dark' ? t.toLight : t.toDark);
  }
  function applyTheme(theme, persist) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    body.className = 'dcp t-' + state.theme;
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', state.theme === 'dark' ? '#0A0C0F' : '#F5F6F2');
    updateThemeLabel();
    if (persist) save('theme', state.theme);
  }

  /* ---------- Copiar correo ---------- */
  function legacyCopy(text) {
    return new Promise(function (res, rej) {
      var ta = el('textarea');
      try {
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0'; body.appendChild(ta); ta.select();
        document.execCommand('copy') ? res() : rej();
      } catch (e) { rej(e); }
      if (ta.parentNode) body.removeChild(ta);
    });
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function setupCopy() {
    var btn = $('#copy-btn'), label = $('#copy-label'), live = $('#live');
    btn.addEventListener('click', function () {
      var email = $('#mail').getAttribute('href').replace(/^mailto:/, '').split('?')[0];
      copyText(email).then(function () {
        var t = T();
        btn.classList.add('copied'); label.textContent = t.copied; live.textContent = t.copiedLive;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          btn.classList.remove('copied'); label.textContent = T().copy; live.textContent = '';
        }, 1800);
      }, function () { live.textContent = email; });
    });
  }

  /* ---------- Init ---------- */
  var savedLang = load('lang'), savedTheme = load('theme');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark', false);
  renderCerts();
  setupCopy();
  $$('.seg button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
  });
  $('#theme-btn').addEventListener('click', function () { applyTheme(state.theme === 'dark' ? 'light' : 'dark', true); });
  $$('.ctab').forEach(function (b) {
    b.addEventListener('click', function () { state.file = b.getAttribute('data-file'); renderCode(); });
  });
  applyLang(savedLang === 'en' ? 'en' : 'es', false);
})();
