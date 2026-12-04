/*!
 * Wikibox Corporate Emulator — logo maker (original SVG marks)
 * Powered by Patheon Team
 */
(function () {
  'use strict';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r2(n) { return Math.round(n * 100) / 100; }

  /* ------------------------------------------------------------------ */
  /* Fonts (system-safe stacks)                                          */
  /* ------------------------------------------------------------------ */
  var FONTS = [
    ['sans', 'Sans — Helvetica / Arial', "'Helvetica Neue', Helvetica, Arial, sans-serif"],
    ['serif', 'Serif — Georgia', "Georgia, 'Times New Roman', serif"],
    ['classic', 'Classic — Times', "'Times New Roman', Times, serif"],
    ['elegant', 'Elegant — Palatino', "'Palatino Linotype', Palatino, 'Book Antiqua', serif"],
    ['humanist', 'Humanist — Trebuchet', "'Trebuchet MS', 'Segoe UI', sans-serif"],
    ['wide', 'Wide — Verdana', 'Verdana, Geneva, sans-serif'],
    ['display', 'Display — Impact', "Impact, 'Arial Black', 'Franklin Gothic Bold', sans-serif"],
    ['heavy', 'Heavy — Arial Black', "'Arial Black', 'Helvetica Neue', Arial, sans-serif"],
    ['mono', 'Mono — Courier', "'Courier New', Courier, monospace"],
    ['system', 'System UI', "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"]
  ];
  function fontStack(id) { for (var i = 0; i < FONTS.length; i++) if (FONTS[i][0] === id) return FONTS[i][2]; return FONTS[0][2]; }

  /* ------------------------------------------------------------------ */
  /* Symbols — drawn in a 100×100 box. c = ink color, k = cut-out color   */
  /* ------------------------------------------------------------------ */
  function poly(n, cx, cy, r, rot) {
    var p = [];
    for (var i = 0; i < n; i++) { var a = (rot || 0) + i * 2 * Math.PI / n; p.push(r2(cx + r * Math.cos(a)) + ',' + r2(cy + r * Math.sin(a))); }
    return p.join(' ');
  }
  function star(cx, cy, ro, ri, n) {
    var p = [];
    for (var i = 0; i < n * 2; i++) { var r = i % 2 ? ri : ro, a = -Math.PI / 2 + i * Math.PI / n; p.push(r2(cx + r * Math.cos(a)) + ',' + r2(cy + r * Math.sin(a))); }
    return p.join(' ');
  }
  function gear() {
    var p = [], n = 10;
    for (var i = 0; i < n * 4; i++) {
      var r = (i % 4 < 2) ? 46 : 36, a = i * Math.PI / (n * 2) - Math.PI / (n * 4);
      p.push(r2(50 + r * Math.cos(a)) + ',' + r2(50 + r * Math.sin(a)));
    }
    return p.join(' ');
  }

  var GLYPHS = {
    temple: function (c) {
      return '<g fill="' + c + '"><polygon points="50,8 92,32 8,32"/><rect x="8" y="35" width="84" height="6"/>' +
        '<rect x="14" y="45" width="11" height="36"/><rect x="32" y="45" width="11" height="36"/><rect x="57" y="45" width="11" height="36"/><rect x="75" y="45" width="11" height="36"/>' +
        '<rect x="5" y="84" width="90" height="8"/></g>';
    },
    bars: function (c) {
      return '<g fill="' + c + '"><rect x="10" y="58" width="15" height="30"/><rect x="31" y="42" width="15" height="46"/><rect x="52" y="26" width="15" height="62"/><rect x="73" y="10" width="15" height="78"/><rect x="6" y="91" width="88" height="5"/></g>';
    },
    globe: function (c) {
      return '<g fill="none" stroke="' + c + '" stroke-width="6"><circle cx="50" cy="50" r="42"/><ellipse cx="50" cy="50" rx="18" ry="42"/><line x1="8" y1="50" x2="92" y2="50"/><path d="M15 29 Q50 39 85 29"/><path d="M15 71 Q50 61 85 71"/></g>';
    },
    chevrons: function (c) {
      return '<g fill="none" stroke="' + c + '" stroke-width="11" stroke-linejoin="miter"><polyline points="14,40 50,18 86,40"/><polyline points="14,64 50,42 86,64"/><polyline points="14,88 50,66 86,88"/></g>';
    },
    cloud: function (c) {
      return '<path fill="' + c + '" d="M26 78 a18 18 0 0 1 -2 -36 a26 26 0 0 1 50 -6 a20 20 0 0 1 4 42 Z"/>';
    },
    bolt: function (c) { return '<polygon fill="' + c + '" points="58,4 18,56 46,56 36,96 82,40 54,40 66,4"/>'; },
    leaf: function (c, k) {
      return '<path fill="' + c + '" d="M14 86 C14 42 44 12 88 12 C88 58 58 86 14 86 Z"/><path d="M18 82 C38 60 56 42 78 22" fill="none" stroke="' + k + '" stroke-width="5" stroke-linecap="round"/>';
    },
    gear: function (c, k) { return '<polygon fill="' + c + '" points="' + gear() + '"/><circle cx="50" cy="50" r="15" fill="' + k + '"/>'; },
    star: function (c) { return '<polygon fill="' + c + '" points="' + star(50, 53, 46, 19, 5) + '"/>'; },
    mountain: function (c, k) {
      return '<polygon fill="' + c + '" points="4,88 38,26 56,56 68,40 96,88"/><polygon fill="' + k + '" points="38,26 47,42 41,38 34,44 31,38"/>';
    },
    wave: function (c) {
      var d = 'M6 0 Q20 -12 34 0 T62 0 T90 0';
      return '<g fill="none" stroke="' + c + '" stroke-width="8" stroke-linecap="round"><path transform="translate(2 30)" d="' + d + '"/><path transform="translate(2 52)" d="' + d + '"/><path transform="translate(2 74)" d="' + d + '"/></g>';
    },
    network: function (c) {
      var pts = poly(6, 50, 50, 38, -Math.PI / 2).split(' ');
      var lines = pts.map(function (p, i) { var q = pts[(i + 1) % 6].split(','), a = p.split(','); return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + q[0] + '" y2="' + q[1] + '"/><line x1="50" y1="50" x2="' + a[0] + '" y2="' + a[1] + '"/>'; }).join('');
      var dots = pts.map(function (p) { var a = p.split(','); return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="9"/>'; }).join('');
      return '<g stroke="' + c + '" stroke-width="5">' + lines + '</g><g fill="' + c + '">' + dots + '<circle cx="50" cy="50" r="11"/></g>';
    },
    building: function (c, k) {
      var w = '';
      for (var y = 22; y < 80; y += 13) for (var x = 38; x < 62; x += 12) w += '<rect x="' + x + '" y="' + y + '" width="6" height="7"/>';
      return '<g fill="' + c + '"><polygon points="32,92 32,14 50,4 68,14 68,92"/><rect x="10" y="50" width="18" height="42"/><rect x="72" y="36" width="18" height="56"/></g><g fill="' + k + '">' + w + '</g>';
    },
    orbit: function (c) {
      return '<g fill="none" stroke="' + c + '" stroke-width="5"><ellipse cx="50" cy="50" rx="44" ry="16"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(120 50 50)"/></g><circle cx="50" cy="50" r="10" fill="' + c + '"/>';
    },
    growth: function (c) {
      return '<g fill="none" stroke="' + c + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><polyline points="10,82 38,52 56,66 82,32"/></g><polygon fill="' + c + '" points="92,16 92,46 64,22"/>';
    },
    gem: function (c, k) {
      return '<polygon fill="' + c + '" points="24,14 76,14 96,38 50,94 4,38"/><g fill="none" stroke="' + k + '" stroke-width="3"><polyline points="4,38 96,38"/><polyline points="24,14 36,38 50,94 64,38 76,14"/><polyline points="36,38 50,14 64,38"/></g>';
    },
    crown: function (c) {
      return '<g fill="' + c + '"><polygon points="8,76 14,26 34,50 50,16 66,50 86,26 92,76"/><rect x="8" y="80" width="84" height="10"/></g>';
    },
    infinity: function (c) {
      return '<path fill="none" stroke="' + c + '" stroke-width="10" stroke-linecap="round" d="M50 50 C40 30 12 30 12 50 C12 70 40 70 50 50 C60 30 88 30 88 50 C88 70 60 70 50 50 Z"/>';
    },
    shieldStar: function (c, k) {
      return '<path fill="' + c + '" d="M50 4 L90 18 L90 50 C90 74 72 90 50 98 C28 90 10 74 10 50 L10 18 Z"/><polygon fill="' + k + '" points="' + star(50, 50, 24, 10, 5) + '"/>';
    },
    pillar: function (c) {
      return '<g fill="' + c + '"><rect x="18" y="8" width="64" height="10"/><rect x="26" y="20" width="48" height="6"/><rect x="34" y="28" width="9" height="56"/><rect x="46" y="28" width="9" height="56"/><rect x="58" y="28" width="9" height="56"/><rect x="22" y="86" width="56" height="8"/></g>';
    }
  };
  var GLYPH_IDS = ['none', 'monogram'].concat(Object.keys(GLYPHS));

  /* Containers in a 100×100 box */
  var SHAPES = {
    none: null,
    circle: function () { return '<circle cx="50" cy="50" r="46"/>'; },
    rounded: function () { return '<rect x="4" y="4" width="92" height="92" rx="20"/>'; },
    square: function () { return '<rect x="4" y="4" width="92" height="92"/>'; },
    hexagon: function () { return '<polygon points="' + poly(6, 50, 50, 47, -Math.PI / 2) + '"/>'; },
    octagon: function () { return '<polygon points="' + poly(8, 50, 50, 47, Math.PI / 8) + '"/>'; },
    diamond: function () { return '<polygon points="50,2 98,50 50,98 2,50"/>'; },
    shield: function () { return '<path d="M50 3 L93 17 L93 50 C93 76 74 92 50 98 C26 92 7 76 7 50 L7 17 Z"/>'; },
    triangle: function () { return '<polygon points="50,4 97,92 3,92"/>'; }
  };
  var SHAPE_IDS = Object.keys(SHAPES);

  var PALETTES = [
    ['#1b2a4a', '#ffffff', '#1b2a4a', '#a8842e'], ['#0f766e', '#ffffff', '#0f2f3a', '#0f766e'],
    ['#b91c1c', '#ffffff', '#1f1f1f', '#b91c1c'], ['#2f3a24', '#e9d8a6', '#2f3a24', '#8a7a3a'],
    ['#4c1d95', '#d9f99d', '#2e1065', '#7c3aed'], ['#ea580c', '#ffffff', '#292524', '#ea580c'],
    ['#1d4ed8', '#ffffff', '#0f172a', '#64748b'], ['#047857', '#ecfdf5', '#064e3b', '#10b981'],
    ['#334155', '#fbbf24', '#0f172a', '#b45309'], ['#111827', '#f9fafb', '#111827', '#6b7280'],
    ['#9d174d', '#ffe4e6', '#500724', '#be185d'], ['#0369a1', '#e0f2fe', '#082f49', '#0ea5e9']
  ];

  function defaults(name) {
    return {
      layout: 'horizontal', glyph: 'temple', letters: initials(name), shape: 'none', style: 'filled', glyphScale: 62,
      primary: '#1b2a4a', secondary: '#ffffff', nameColor: '#1b2a4a', taglineColor: '#a8842e', bg: '',
      name: name || 'Company', tagline: '', font: 'serif', bold: true, upper: true, spacing: 2,
      taglineSize: 38, taglineSpacing: 4
    };
  }
  function initials(name) {
    var w = String(name || '').replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean);
    return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || 'C').slice(0, 2)).toUpperCase();
  }

  /* ------------------------------------------------------------------ */
  /* Rendering                                                           */
  /* ------------------------------------------------------------------ */
  var measureCtx = null;
  function measure(text, size, family, weight, spacing) {
    if (!text) return 0;
    if (typeof document === 'undefined') return text.length * size * 0.6 + spacing * text.length;
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = (weight || 'normal') + ' ' + size + 'px ' + family;
    var w = measureCtx.measureText(text).width;
    return w + (spacing || 0) * text.length;
  }

  function emblem(cfg) {
    if (cfg.glyph === 'none' && cfg.shape === 'none') return '';
    var shape = SHAPES[cfg.shape];
    var filled = cfg.style !== 'outline';
    var ink = shape && filled ? cfg.secondary : cfg.primary;
    var cut = shape && filled ? cfg.primary : (cfg.bg || '#ffffff');
    var out = '';
    if (shape) {
      out += filled ? '<g fill="' + cfg.primary + '">' + shape() + '</g>'
        : '<g fill="none" stroke="' + cfg.primary + '" stroke-width="5">' + shape() + '</g>';
    }
    var sc = (shape ? Math.max(20, Math.min(95, +cfg.glyphScale || 60)) : 100) / 100;
    var off = (1 - sc) * 50;
    if (cfg.shape === 'triangle') off += sc * 0; // keep centered
    var dy = cfg.shape === 'triangle' && shape ? 10 : 0;
    if (cfg.glyph === 'monogram') {
      var L = String(cfg.letters || '').slice(0, 3) || 'C';
      var fam = fontStack(cfg.font);
      var fs = 100 * sc * (L.length > 2 ? 0.55 : L.length > 1 ? 0.7 : 0.95);
      var tw = measure(L, fs, fam, 'bold', 0);
      if (tw > 100 * sc) fs = fs * (100 * sc) / tw;
      out += '<text x="50" y="' + r2(50 + dy + fs * 0.35) + '" text-anchor="middle" font-family="' + esc(fam) + '" font-weight="bold" font-size="' + r2(fs) + '" fill="' + ink + '">' + esc(L) + '</text>';
    } else if (GLYPHS[cfg.glyph]) {
      out += '<g transform="translate(' + r2(off) + ' ' + r2(off + dy) + ') scale(' + r2(sc) + ')">' + GLYPHS[cfg.glyph](ink, cut) + '</g>';
    }
    return out;
  }

  function render(cfg) {
    var fam = fontStack(cfg.font);
    var name = cfg.upper ? String(cfg.name || '').toUpperCase() : String(cfg.name || '');
    var tag = cfg.upper ? String(cfg.tagline || '').toUpperCase() : String(cfg.tagline || '');
    var showText = cfg.layout !== 'emblem';
    var showEmblem = cfg.layout !== 'text' && (cfg.glyph !== 'none' || cfg.shape !== 'none');
    var weight = cfg.bold ? 'bold' : 'normal';
    var pad = 8, gap = 18, E = 100;
    var em = showEmblem ? emblem(cfg) : '';
    var parts = [], W, H;

    var stacked = cfg.layout === 'stacked';
    var nameSize = showText ? (stacked ? 34 : (tag ? 40 : 48)) : 0;
    var tagSize = tag ? nameSize * Math.max(20, Math.min(80, +cfg.taglineSize || 38)) / 100 : 0;
    var ls = +cfg.spacing || 0, tls = +cfg.taglineSpacing || 0;
    var nw = showText ? measure(name, nameSize, fam, weight, ls) : 0;
    var tw = showText && tag ? measure(tag, tagSize, fam, 'normal', tls) : 0;
    var textW = Math.max(nw, tw);

    function textBlock(x, top, anchor) {
      var s = '';
      var y1 = top + nameSize * 0.8;
      s += '<text x="' + r2(x) + '" y="' + r2(y1) + '" text-anchor="' + anchor + '" font-family="' + esc(fam) + '" font-weight="' + weight + '" font-size="' + nameSize + '" letter-spacing="' + ls + '" fill="' + cfg.nameColor + '">' + esc(name) + '</text>';
      if (tag) {
        var y2 = y1 + tagSize * 1.45;
        s += '<text x="' + r2(x) + '" y="' + r2(y2) + '" text-anchor="' + anchor + '" font-family="' + esc(fam) + '" font-size="' + r2(tagSize) + '" letter-spacing="' + tls + '" fill="' + cfg.taglineColor + '">' + esc(tag) + '</text>';
      }
      return s;
    }
    var textH = nameSize * 0.8 + (tag ? tagSize * 1.45 : 0) + nameSize * 0.22;

    if (!showText) {
      W = E + pad * 2; H = E + pad * 2;
      parts.push('<g transform="translate(' + pad + ' ' + pad + ')">' + em + '</g>');
    } else if (!showEmblem) {
      W = textW + pad * 2; H = textH + pad * 2;
      parts.push(textBlock(pad, pad, 'start'));
    } else if (stacked) {
      W = Math.max(E, textW) + pad * 2; H = E + gap * 0.7 + textH + pad * 2;
      parts.push('<g transform="translate(' + r2((W - E) / 2) + ' ' + pad + ')">' + em + '</g>');
      parts.push(textBlock(W / 2, pad + E + gap * 0.7, 'middle'));
    } else {
      W = E + gap + textW + pad * 2; H = Math.max(E, textH) + pad * 2;
      parts.push('<g transform="translate(' + pad + ' ' + r2((H - E) / 2) + ')">' + em + '</g>');
      parts.push(textBlock(pad + E + gap, (H - textH) / 2, 'start'));
    }
    W = Math.ceil(W); H = Math.ceil(H);
    var bg = cfg.bg ? '<rect width="' + W + '" height="' + H + '" fill="' + cfg.bg + '"/>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' + bg + parts.join('') + '</svg>';
  }

  function toDataUrl(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }

  function randomize(cfg) {
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    var p = pick(PALETTES);
    var shape = pick(SHAPE_IDS);
    var glyph = pick(GLYPH_IDS.filter(function (g) { return g !== 'none'; }));
    return Object.assign({}, cfg, {
      primary: p[0], secondary: p[1], nameColor: p[2], taglineColor: p[3],
      shape: shape, glyph: glyph, style: Math.random() < 0.75 ? 'filled' : 'outline',
      font: pick(FONTS)[0], bold: Math.random() < 0.7, upper: Math.random() < 0.6,
      spacing: pick([0, 1, 2, 3]), layout: pick(['horizontal', 'horizontal', 'stacked']),
      glyphScale: 55 + Math.floor(Math.random() * 15)
    });
  }

  /* ------------------------------------------------------------------ */
  /* Dialog UI                                                           */
  /* ------------------------------------------------------------------ */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'value') el.value = v;
      else if (k === 'checked') el.checked = !!v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      (Array.isArray(c) ? c : [c]).forEach(function (x) { if (x != null && x !== false) el.appendChild(x.nodeType ? x : document.createTextNode(String(x))); });
    }
    return el;
  }

  function open(opts) {
    var T = opts.T;
    var cfg = Object.assign(defaults(opts.name), opts.cfg || {});
    if (!opts.cfg && opts.name) { cfg.name = opts.name; cfg.letters = initials(opts.name); }
    var dlg, preview, previewDark, controls;

    function field(label, el) { return h('label', { class: 'lm-field' }, h('span', null, label), el); }
    function text(key, ph) {
      var i = h('input', { type: 'text', value: cfg[key] || '', placeholder: ph || '', spellcheck: 'false' });
      i.addEventListener('input', function () { cfg[key] = i.value; update(); });
      return i;
    }
    function range(key, min, max, step) {
      var i = h('input', { type: 'range', min: min, max: max, step: step || 1, value: cfg[key] });
      var o = h('output', null, String(cfg[key]));
      i.addEventListener('input', function () { cfg[key] = +i.value; o.textContent = i.value; update(); });
      return h('div', { class: 'lm-range' }, i, o);
    }
    function color(key, allowEmpty) {
      var c = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(cfg[key]) ? cfg[key] : '#ffffff' });
      c.addEventListener('input', function () { cfg[key] = c.value; if (chk) chk.checked = false; update(); });
      var chk = null;
      if (allowEmpty) {
        chk = h('input', { type: 'checkbox', checked: !cfg[key] });
        chk.addEventListener('change', function () { cfg[key] = chk.checked ? '' : c.value; update(); });
        return h('div', { class: 'lm-color' }, c, h('label', { class: 'check small' }, chk, T.transparent));
      }
      return h('div', { class: 'lm-color' }, c);
    }
    function toggle(key, label) {
      var i = h('input', { type: 'checkbox', checked: !!cfg[key] });
      i.addEventListener('change', function () { cfg[key] = i.checked; update(); });
      return h('label', { class: 'check' }, i, label);
    }
    function seg(key, items) {
      var wrap = h('div', { class: 'seg lm-seg' });
      items.forEach(function (it) {
        var b = h('button', { type: 'button', 'aria-pressed': String(cfg[key] === it[0]) }, it[1]);
        b.addEventListener('click', function () {
          cfg[key] = it[0];
          wrap.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          update();
        });
        wrap.appendChild(b);
      });
      return wrap;
    }
    function tiles(key, ids, drawFn) {
      var wrap = h('div', { class: 'lm-tiles' });
      ids.forEach(function (id) {
        var b = h('button', { type: 'button', class: 'lm-tile', title: id, 'aria-label': id, 'aria-pressed': String(cfg[key] === id), html: drawFn(id) });
        b.addEventListener('click', function () {
          cfg[key] = id;
          wrap.querySelectorAll('.lm-tile').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          update();
        });
        wrap.appendChild(b);
      });
      return wrap;
    }
    function glyphTile(id) {
      if (id === 'none') return '<svg viewBox="0 0 100 100"><line x1="20" y1="80" x2="80" y2="20" stroke="#9aa3b2" stroke-width="6"/></svg>';
      if (id === 'monogram') return '<svg viewBox="0 0 100 100"><text x="50" y="68" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="52" fill="#1d2430">Ab</text></svg>';
      return '<svg viewBox="0 0 100 100">' + GLYPHS[id]('#1d2430', '#ffffff') + '</svg>';
    }
    function shapeTile(id) {
      if (id === 'none') return '<svg viewBox="0 0 100 100"><line x1="20" y1="80" x2="80" y2="20" stroke="#9aa3b2" stroke-width="6"/></svg>';
      return '<svg viewBox="0 0 100 100"><g fill="none" stroke="#1d2430" stroke-width="7">' + SHAPES[id]() + '</g></svg>';
    }
    function fontSelect() {
      var s = h('select', null, FONTS.map(function (f) { return h('option', { value: f[0], style: 'font-family:' + f[2] }, f[1]); }));
      s.value = cfg.font;
      s.addEventListener('change', function () { cfg.font = s.value; update(); });
      return s;
    }

    var lettersField;
    function update() {
      var svg = render(cfg);
      preview.innerHTML = svg;
      previewDark.innerHTML = svg;
      if (lettersField) lettersField.style.display = cfg.glyph === 'monogram' ? '' : 'none';
    }

    function buildControls() {
      controls.innerHTML = '';
      lettersField = field(T.letters, text('letters', 'AB'));
      controls.appendChild(h('div', { class: 'lm-sec' }, h('h3', null, T.layoutT),
        seg('layout', [['horizontal', T.layouts.horizontal], ['stacked', T.layouts.stacked], ['emblem', T.layouts.emblem], ['text', T.layouts.text]])));
      controls.appendChild(h('div', { class: 'lm-sec' }, h('h3', null, T.text),
        field(T.name, text('name', 'Company')),
        field(T.tagline, text('tagline', '')),
        field(T.font, fontSelect()),
        h('div', { class: 'lm-row' }, toggle('bold', T.bold), toggle('upper', T.upper)),
        h('div', { class: 'lm-row2' }, field(T.spacing, range('spacing', -2, 12)), field(T.taglineSpacing, range('taglineSpacing', 0, 14))),
        field(T.taglineSize, range('taglineSize', 20, 80))));
      controls.appendChild(h('div', { class: 'lm-sec' }, h('h3', null, T.emblem),
        h('div', { class: 'lm-sub' }, T.glyph), tiles('glyph', GLYPH_IDS, glyphTile),
        lettersField,
        h('div', { class: 'lm-sub' }, T.container), tiles('shape', SHAPE_IDS, shapeTile),
        seg('style', [['filled', T.filled], ['outline', T.outline]]),
        field(T.glyphScale, range('glyphScale', 30, 90))));
      controls.appendChild(h('div', { class: 'lm-sec' }, h('h3', null, T.colors),
        h('div', { class: 'lm-row2' }, field(T.primary, color('primary')), field(T.secondary, color('secondary'))),
        h('div', { class: 'lm-row2' }, field(T.nameColor, color('nameColor')), field(T.taglineColor, color('taglineColor'))),
        field(T.background, color('bg', true))));
    }

    function downloadBlob(blob, name) {
      var a = h('a', { href: URL.createObjectURL(blob), download: name });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }
    function fileBase() {
      return (cfg.name || 'logo').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'logo';
    }
    function downloadPng() {
      var svg = render(cfg);
      var m = /width="(\d+)" height="(\d+)"/.exec(svg);
      var img = new Image();
      img.onload = function () {
        var s = 4, c = document.createElement('canvas');
        c.width = +m[1] * s; c.height = +m[2] * s;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { if (b) downloadBlob(b, fileBase() + '-logo.png'); }, 'image/png');
      };
      img.src = toDataUrl(svg);
    }

    preview = h('div', { class: 'lm-preview lm-light' });
    previewDark = h('div', { class: 'lm-preview lm-dark' });
    controls = h('div', { class: 'lm-controls' });

    dlg = h('dialog', { class: 'lm-dialog', 'aria-label': T.title },
      h('div', { class: 'dlg-head' }, h('h2', null, '✦ ' + T.title),
        h('button', { type: 'button', class: 'icon-btn', 'aria-label': T.cancel, onclick: function () { dlg.close(); } }, '✕')),
      h('div', { class: 'lm-body' },
        controls,
        h('div', { class: 'lm-side' },
          h('div', { class: 'lm-sub' }, T.previewOn),
          preview, previewDark,
          h('div', { class: 'lm-note' }, T.hint),
          h('button', { type: 'button', class: 'btn', onclick: function () { cfg = randomize(cfg); buildControls(); update(); } }, '🎲 ' + T.random))),
      h('div', { class: 'lm-foot' },
        h('button', { type: 'button', class: 'btn small', onclick: function () { downloadBlob(new Blob([render(cfg)], { type: 'image/svg+xml' }), fileBase() + '-logo.svg'); } }, '⬇ ' + T.downloadSvg),
        h('button', { type: 'button', class: 'btn small', onclick: downloadPng }, '⬇ ' + T.downloadPng),
        h('span', { class: 'lm-spacer' }),
        h('button', { type: 'button', class: 'btn', onclick: function () { dlg.close(); } }, T.cancel),
        h('button', { type: 'button', class: 'btn primary', onclick: function () {
          var svg = render(cfg);
          var m = /width="(\d+)"/.exec(svg);
          opts.onApply(toDataUrl(svg), JSON.parse(JSON.stringify(cfg)), +m[1], fileBase() + '-logo.svg');
          dlg.close();
        } }, '✓ ' + T.apply)));

    dlg.addEventListener('close', function () { dlg.remove(); });
    document.body.appendChild(dlg);
    buildControls();
    update();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  window.WCE_LOGO = { render: render, toDataUrl: toDataUrl, defaults: defaults, randomize: randomize, open: open, glyphs: GLYPH_IDS, shapes: SHAPE_IDS };
})();
