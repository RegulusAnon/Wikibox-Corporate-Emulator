/*!
 * Wikibox Corporate Emulator — editor application
 * Powered by Patheon Team
 */
(function () {
  'use strict';

  var LANGS = ['pt', 'en', 'es', 'fr', 'ru'];
  var LANG = document.documentElement.getAttribute('data-ui-lang');
  if (LANGS.indexOf(LANG) < 0) LANG = 'en';
  var I18N = window.WCE_I18N;
  var R = window.WCE;
  var PRESETS = window.WCE_PRESETS;

  function deepMerge(base, over) {
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(over || {}).forEach(function (k) {
      var v = over[k];
      out[k] = (v && typeof v === 'object' && !Array.isArray(v) && typeof v !== 'function' && base[k] && typeof base[k] === 'object') ? deepMerge(base[k], v) : v;
    });
    return out;
  }
  var T = deepMerge(I18N.en.ui, I18N[LANG].ui);

  var LS_CURRENT = 'wce.current.v2';
  var LS_SLOTS = 'wce.slots.v1';
  var LS_PREFS = 'wce.prefs.v2';

  var prefs = Object.assign({ theme: 'light', view: 'page', zoom: 100, scale: 2, flavor: 'company', tab: 'preview', etab: 'company' }, readJSON(LS_PREFS) || {});
  var state = loadCurrent() || presetState('pantheon');

  try { localStorage.setItem('wce.lang', LANG); } catch (e) { /* ignore */ }

  /* ------------------------------------------------------------------ */
  /* Utilities                                                           */
  /* ------------------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'class') el.className = v;
        else if (k === 'value') el.value = v;
        else if (k === 'checked') el.checked = !!v;
        else if (k === 'html') el.innerHTML = v;
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }

  function readJSON(key) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }
  function loadCurrent() {
    var d = readJSON(LS_CURRENT) || readJSON('wce.current.v1');
    return d ? R.normalize(d, LANG) : null;
  }

  function presetState(id) {
    var data = PRESETS.get(id, LANG);
    var extra = data.pageExtra; delete data.pageExtra;
    var s = R.normalize(data, LANG);
    R.applyGenerated(s);
    if (extra) {
      var first = s.page.sections[0];
      (extra.boxes || []).forEach(function (b) {
        b.id = R.uid('b');
        if (b.where === 'history') b.where = first ? first.id : 'lead';
        s.page.boxes.unshift(b);
      });
      (extra.refs || []).forEach(function (r) { s.page.refs.push(r); });
      if (extra.leadNote) s.page.lead = s.page.lead.replace(/(\.)?$/, function (m) { return m + extra.leadNote; });
    }
    return s;
  }

  function getP(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, state); }
  function setP(path, v) {
    var ks = path.split('.'), o = state;
    for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]];
    o[ks[ks.length - 1]] = v;
  }

  var toastTimer;
  function toast(msg, ms) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
  }

  function slug(s) {
    return (R.plain(s) || 'infobox').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'infobox';
  }

  function download(blob, name) {
    var a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function copyText(txt) {
    var done = function () { toast(T.copied); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = h('textarea', { style: 'position:fixed;opacity:0' }); ta.value = txt;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      ta.remove();
    }
  }

  function move(arr, i, d) {
    var j = i + d;
    if (j < 0 || j >= arr.length) return false;
    var x = arr[i]; arr[i] = arr[j]; arr[j] = x;
    return true;
  }

  /* ------------------------------------------------------------------ */
  /* Change pipeline                                                     */
  /* ------------------------------------------------------------------ */
  var rafId = 0, saveTimer = 0;
  function changed() {
    if (!rafId) rafId = requestAnimationFrame(function () { rafId = 0; renderPreview(); refreshCode(); });
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      if (!writeJSON(LS_CURRENT, state)) toast(T.storageFull, 5000);
    }, 400);
  }
  function savePrefs() { writeJSON(LS_PREFS, prefs); }

  /* ------------------------------------------------------------------ */
  /* Generic controls (bound to an object + key)                          */
  /* ------------------------------------------------------------------ */
  var uidN = 0;
  function nid() { return 'wce-f' + (++uidN); }

  function field(label, control, sub) {
    var lab = control && /^(INPUT|SELECT|TEXTAREA)$/.test(control.tagName) && control.id;
    return h('div', { class: 'f' },
      label ? h(lab ? 'label' : 'div', lab ? { for: control.id } : { class: 'lbl' }, label) : null,
      control,
      sub ? h('div', { class: 'sub' }, sub) : null);
  }

  function inp(obj, key, ph, type, onInput) {
    var el = h('input', { type: type || 'text', id: nid(), value: obj[key] == null ? '' : obj[key], placeholder: ph || '', spellcheck: 'false' });
    el.addEventListener('input', function () { obj[key] = type === 'number' ? (el.value === '' ? '' : +el.value) : el.value; if (onInput) onInput(el.value); changed(); });
    return el;
  }
  function ta(obj, key, ph, rows) {
    var el = h('textarea', { id: nid(), placeholder: ph || '', rows: rows || 3, spellcheck: 'true' });
    el.value = obj[key] || '';
    el.addEventListener('input', function () { obj[key] = el.value; changed(); });
    return el;
  }
  function selO(obj, key, options, onchange) {
    var el = h('select', { id: nid() }, options.map(function (o) { return h('option', { value: o[0] }, o[1]); }));
    el.value = obj[key] == null ? options[0][0] : String(obj[key]);
    el.addEventListener('change', function () { obj[key] = el.value; changed(); if (onchange) onchange(el.value); });
    return el;
  }
  /** Checkbox bound to obj[key]; when defaultTrue, an undefined value counts as checked. */
  function chkO(obj, key, label, defaultTrue) {
    var el = h('input', { type: 'checkbox', checked: defaultTrue ? obj[key] !== false : !!obj[key] });
    el.addEventListener('change', function () { obj[key] = el.checked; changed(); });
    return h('label', { class: 'check' }, el, label);
  }

  /* path-based shorthands for the company object */
  function txt(path, ph) {
    var ks = path.split('.'), key = ks.pop();
    var obj = ks.length ? getP(ks.join('.')) : state;
    return inp(obj, key, ph);
  }
  function sel(path, options, onchange) {
    var ks = path.split('.'), key = ks.pop();
    return selO(ks.length ? getP(ks.join('.')) : state, key, options, onchange);
  }
  function chk(path, label) {
    var ks = path.split('.'), key = ks.pop();
    var obj = ks.length ? getP(ks.join('.')) : state;
    var el = h('input', { type: 'checkbox', checked: !!obj[key] });
    el.addEventListener('change', function () { obj[key] = el.checked; changed(); });
    return h('label', { class: 'check' }, el, label);
  }

  function iconBtn(sym, title, fn, extra) {
    return h('button', { type: 'button', class: 'icon-btn' + (extra ? ' ' + extra : ''), title: title, 'aria-label': title, onclick: fn }, sym);
  }
  function rowTools(arr, i, redraw) {
    return [
      iconBtn('↑', T.moveUp, function () { if (move(arr, i, -1)) { redraw(); changed(); } }),
      iconBtn('↓', T.moveDown, function () { if (move(arr, i, 1)) { redraw(); changed(); } }),
      iconBtn('✕', T.remove, function () { arr.splice(i, 1); redraw(); changed(); }, 'del')
    ];
  }

  /** Editable list of strings with add / remove / reorder and multi-line paste. */
  function listEditor(arrGetter, ph) {
    if (typeof arrGetter === 'string') { var p = arrGetter; arrGetter = function () { return getP(p); }; }
    var wrap = h('div', { class: 'list' });
    function draw(focusIdx) {
      var arr = arrGetter();
      wrap.innerHTML = '';
      arr.forEach(function (v, i) {
        var el = h('input', { type: 'text', value: v, placeholder: ph || T.ph.list, spellcheck: 'false' });
        el.addEventListener('input', function () { arr[i] = el.value; changed(); });
        el.addEventListener('paste', function (e) {
          var t = (e.clipboardData || window.clipboardData).getData('text');
          if (t && /\n/.test(t.trim())) {
            e.preventDefault();
            var lines = t.split(/\r?\n/).map(function (x) { return x.replace(/^\s*[*•\-]\s*/, '').trim(); }).filter(Boolean);
            var cur = el.value;
            arr.splice.apply(arr, [i, 1].concat(cur ? [cur].concat(lines) : lines));
            draw(i + lines.length - (cur ? 0 : 1)); changed();
          }
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); arr.splice(i + 1, 0, ''); draw(i + 1); changed(); }
        });
        wrap.appendChild(h('div', { class: 'li' }, el, rowTools(arr, i, draw)));
        if (focusIdx === i) setTimeout(function () { el.focus(); }, 0);
      });
      wrap.appendChild(h('button', { type: 'button', class: 'add-btn', onclick: function () { arr.push(''); draw(arr.length - 1); changed(); } }, '+ ' + T.add));
    }
    draw();
    return wrap;
  }

  function peopleEditor() {
    var wrap = h('div', { class: 'list' });
    function draw(focusIdx) {
      var arr = state.keyPeople;
      wrap.innerHTML = '';
      arr.forEach(function (p, i) {
        var n = inp(p, 'name', T.personName); n.setAttribute('aria-label', T.personName);
        var r = inp(p, 'role', T.personRole); r.setAttribute('aria-label', T.personRole);
        wrap.appendChild(h('div', { class: 'person' }, n, r, rowTools(arr, i, draw)));
        if (focusIdx === i) setTimeout(function () { n.focus(); }, 0);
      });
      wrap.appendChild(h('button', { type: 'button', class: 'add-btn', onclick: function () { arr.push({ name: '', role: '' }); draw(arr.length - 1); changed(); } }, '+ ' + T.addPerson));
    }
    draw();
    return wrap;
  }

  function moneyEditor(key) {
    var trends = ['none', 'increase', 'decrease', 'steady'].map(function (t) { return [t, T.trends[t]]; });
    var o = state[key];
    return h('div', { class: 'group' },
      h('div', { class: 'group-title' }, T.f[key]),
      h('div', { class: 'row3' },
        field(T.value, inp(o, 'value', T.ph.money)),
        field(T.year, inp(o, 'year', '2025')),
        field(T.trend, selO(o, 'trend', trends))));
  }

  function countEditor(key) {
    var o = state[key];
    return h('div', { class: 'group' },
      h('div', { class: 'group-title' }, T.f[key]),
      h('div', { class: 'row-2-1' },
        field(T.value, inp(o, 'value', T.ph.number)),
        field(T.year, inp(o, 'year', '2025'))));
  }

  function dateEditor(key) {
    var o = state[key];
    return h('div', { class: 'group' },
      h('div', { class: 'group-title' }, T.f[key]),
      h('div', { class: 'row2' },
        field(T.date, inp(o, 'date', '1987-03-14')),
        field(T.place, inp(o, 'place', T.ph.city))),
      h('div', { class: 'sub' }, T.dateHint),
      chk(key + '.age', T.showAge));
  }

  /** Image editor bound to an image object {src, file, width, alt}. */
  function imageEditor(img, title, extra) {
    var thumb = h('div', { class: 'img-thumb' });
    var urlIn = h('input', { type: 'text', id: nid(), placeholder: 'https://…', spellcheck: 'false' });
    var fileIn = h('input', { type: 'file', accept: 'image/*', class: 'file-input' });
    var range = h('input', { type: 'range', min: 40, max: 330, step: 1, value: img.width || 220, 'aria-label': T.imgWidth });
    var num = h('input', { type: 'number', class: 'range-val', min: 20, max: 600, value: img.width || 220, 'aria-label': T.imgWidth });
    var fileNameIn = inp(img, 'file', 'Logo.svg');

    function drawThumb() {
      thumb.innerHTML = '';
      if (img.src) thumb.appendChild(h('img', { src: img.src, alt: '' }));
      else thumb.textContent = T.imgNone;
      urlIn.value = /^data:/.test(img.src) ? '' : (img.src || '');
      urlIn.placeholder = /^data:/.test(img.src) ? '(' + T.imgUpload.toLowerCase() + ')' : 'https://…';
    }
    urlIn.addEventListener('input', function () { img.src = urlIn.value.trim(); delete img.logoCfg; drawThumb(); changed(); });
    fileIn.addEventListener('change', function () {
      var f = fileIn.files && fileIn.files[0];
      if (!f) return;
      if (f.size > 1.5 * 1024 * 1024) toast(T.imgTooBig, 4000);
      var rd = new FileReader();
      rd.onload = function () {
        img.src = rd.result; delete img.logoCfg;
        if (!img.file) { img.file = f.name; fileNameIn.value = f.name; }
        drawThumb(); changed();
      };
      rd.readAsDataURL(f);
      fileIn.value = '';
    });
    function setW(v) { v = Math.max(20, Math.min(600, +v || 220)); img.width = v; range.value = v; num.value = v; changed(); }
    range.addEventListener('input', function () { setW(range.value); });
    num.addEventListener('input', function () { if (num.value) setW(num.value); });

    drawThumb();
    return h('div', { class: 'group' },
      title ? h('div', { class: 'group-title' }, title) : null,
      h('div', { class: 'img-editor' },
        thumb,
        h('div', { class: 'img-fields' },
          field(T.imgUrl, urlIn),
          h('div', { class: 'inline wrap-tight' },
            h('button', { type: 'button', class: 'btn small', onclick: function () { fileIn.click(); } }, '⬆ ' + T.imgUpload),
            h('button', { type: 'button', class: 'btn small accent', onclick: function () {
              window.WCE_LOGO.open({
                T: T.logo, cfg: img.logoCfg, name: R.plain(state.tradeName) || R.plain(state.name),
                onApply: function (url, cfg, w, file) {
                  img.src = url; img.logoCfg = cfg;
                  if (!img.file || /-logo\.svg$/.test(img.file)) { img.file = file; fileNameIn.value = file; }
                  if (!img.alt) img.alt = cfg.name;
                  setW(Math.min(260, Math.max(90, Math.round(w * (cfg.layout === 'stacked' || cfg.layout === 'emblem' ? 1 : 0.75)))));
                  drawThumb(); changed(); toast(T.logo.applied);
                }
              });
            } }, '✦ ' + (img.logoCfg ? T.logo.edit : T.logo.open)),
            h('button', { type: 'button', class: 'btn small danger', onclick: function () { img.src = ''; delete img.logoCfg; drawThumb(); changed(); } }, T.imgRemove),
            fileIn))),
      field(T.imgWidth, h('div', { class: 'inline' }, range, num)),
      h('div', { class: 'row2' }, field(T.imgAlt, inp(img, 'alt', '')), field(T.imgFile, fileNameIn)),
      extra || null);
  }

  /** Rows editor for infobox-like boxes (custom fields, extra infoboxes). */
  function rowsEditor(arr, posOptions) {
    var wrap = h('div', { class: 'list' });
    function draw() {
      wrap.innerHTML = '';
      if (!arr.length) wrap.appendChild(h('div', { class: 'empty-note' }, T.customEmpty));
      arr.forEach(function (c, i) {
        if (!c.kind) c.kind = 'row';
        var kind = selO(c, 'kind', ['row', 'header', 'full'].map(function (k) { return [k, T.kinds[k]]; }), vis);
        var lab = inp(c, 'label', T.customLabel); lab.setAttribute('aria-label', T.customLabel);
        var val = h('textarea', { rows: 2, placeholder: T.customValue, 'aria-label': T.customValue, spellcheck: 'false' });
        val.value = c.value || '';
        val.addEventListener('input', function () { c.value = val.value; changed(); });
        var item = h('div', { class: 'custom-item' },
          h('div', { class: 'custom-top' }, kind, rowTools(arr, i, draw)),
          lab, val,
          posOptions ? field(T.customAfter, selO(c, 'after', posOptions())) : null);
        function vis() {
          lab.style.display = c.kind === 'full' ? 'none' : '';
          val.style.display = c.kind === 'header' ? 'none' : '';
          item.classList.toggle('is-header', c.kind === 'header');
        }
        vis();
        wrap.appendChild(item);
      });
      function adder(kind, label) {
        return h('button', { type: 'button', class: 'add-btn', onclick: function () {
          var o = { kind: kind, label: '', value: '' };
          if (posOptions) o.after = 'end';
          arr.push(o); draw(); changed();
          var items = wrap.querySelectorAll('.custom-item');
          var last = items[items.length - 1];
          if (last) { var f = last.querySelector(kind === 'full' ? 'textarea' : 'input'); if (f) f.focus(); }
        } }, '+ ' + label);
      }
      wrap.appendChild(h('div', { class: 'add-row' }, adder('row', T.addRow), adder('header', T.addHeader), adder('full', T.addFull)));
    }
    draw();
    return wrap;
  }

  function positionOptions() {
    var L = state.look.boxLang;
    var opts = [['top', T.posTop]];
    R.rowKeys.forEach(function (k) { opts.push([k, T.posAfter + ((state.labels[k] || '').trim() || R.defaultLabel(L, k))]); });
    opts.push(['end', T.posEnd]);
    return opts;
  }

  function labelsEditor() {
    var L = state.look.boxLang;
    var wrap = h('div', { class: 'list' });
    var inputs = [];
    wrap.appendChild(h('div', { class: 'sub' }, T.labelsHint));
    R.rowKeys.forEach(function (k) {
      var el = h('input', { type: 'text', id: nid(), value: state.labels[k] || '', placeholder: R.defaultLabel(L, k), spellcheck: 'false' });
      el.addEventListener('input', function () {
        if (el.value.trim()) state.labels[k] = el.value; else delete state.labels[k];
        changed();
      });
      inputs.push(el);
      var hid = h('input', { type: 'checkbox', checked: !!state.hidden[k] });
      hid.addEventListener('change', function () { if (hid.checked) state.hidden[k] = true; else delete state.hidden[k]; changed(); });
      wrap.appendChild(h('div', { class: 'label-row' },
        h('label', { for: el.id, class: 'label-key' }, T.f[k] || R.defaultLabel(LANG, k)),
        el,
        h('label', { class: 'check small' }, hid, T.hide)));
    });
    wrap.appendChild(h('button', { type: 'button', class: 'btn small', style: 'align-self:flex-start', onclick: function () {
      state.labels = {}; inputs.forEach(function (i) { i.value = ''; }); changed();
    } }, T.resetLabels));
    return wrap;
  }

  function colorField(obj, key, fallback) {
    var t = h('input', { type: 'text', id: nid(), value: obj[key] || '', placeholder: fallback, spellcheck: 'false' });
    var c = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(obj[key]) ? obj[key] : fallback, 'aria-label': key });
    t.addEventListener('input', function () {
      obj[key] = t.value.trim();
      if (/^#[0-9a-f]{6}$/i.test(t.value.trim())) c.value = t.value.trim();
      changed();
    });
    c.addEventListener('input', function () { t.value = c.value; obj[key] = c.value; changed(); });
    var clr = h('button', { type: 'button', class: 'btn small', onclick: function () { t.value = ''; obj[key] = ''; changed(); } }, T.clear);
    return h('div', { class: 'color-field' }, c, t, clr);
  }

  function appearanceEditor() {
    var lk = state.look;
    return [
      h('div', { class: 'row2' },
        field(T.boxLang, selO(lk, 'boxLang', LANGS.map(function (l) { return [l, I18N[l].name]; }), function () { buildForm(true); })),
        field(T.float, selO(lk, 'float', ['right', 'left', 'none'].map(function (k) { return [k, T.floats[k]]; })))),
      h('div', { class: 'row2' }, field(T.width, inp(lk, 'width', '22', 'number')), field(T.fontScale, inp(lk, 'fontScale', '88', 'number'))),
      field(T.dateFormat, selO(lk, 'dateFormat', [['mdy', T.mdy], ['dmy', T.dmy]])),
      field(T.titleBg, colorField(lk, 'titleBg', '#f8f9fa')),
      field(T.titleColor, colorField(lk, 'titleColor', '#202122')),
      field(T.headerBg, colorField(lk, 'headerBg', '#dde3f0'))
    ];
  }

  /* ------------------------------------------------------------------ */
  /* Sections                                                            */
  /* ------------------------------------------------------------------ */
  var openSections = { identity: true, finance: true, pageArticle: true, pageSections: true, boxes: true, notes: true };

  function section(id, body, count) {
    var d = h('details', { class: 'sec', 'data-sec': id },
      h('summary', null, T.sections[id], count ? h('span', { class: 'sec-count' }, count) : null),
      h('div', { class: 'sec-body' }, body));
    if (openSections[id]) d.open = true;
    d.addEventListener('toggle', function () { openSections[id] = d.open; });
    return d;
  }

  function hintBox(text) {
    return h('div', { class: 'hint-box', html: R.esc(text).replace(/(\[\[[^\]]+\]\]|\[https?:[^\]]+\]|'''[^']+'''|''[^']+''|&lt;br&gt;|&lt;ref[^&]*&gt;[^&]*&lt;\/ref&gt;|&lt;ref[^&]*\/&gt;|\{\{[^}]+\}\})/g, '<code>$1</code>') });
  }

  /* ---------- Company tab ---------- */
  function companyForm(pane) {
    var L = state.look.boxLang;
    var typeOpts = Object.keys(I18N[L].types).map(function (k) { return [k, I18N[L].types[k][0]]; });
    var typeCustom = field(T.f.typeCustom, txt('typeCustom', ''));
    function typeVis(v) { typeCustom.style.display = v === 'custom' ? '' : 'none'; }

    pane.appendChild(hintBox(T.markupHint));

    pane.appendChild(section('identity', [
      field(T.f.name, txt('name', T.ph.name)),
      field(T.f.tradeName, txt('tradeName', '')),
      h('div', { class: 'row-2-1' }, field(T.f.nativeName, txt('nativeName', '')), field(T.f.nativeNameLang, txt('nativeNameLang', T.ph.nativeNameLang))),
      field(T.f.romanizedName, txt('romanizedName', '')),
      field(T.f.formerName, listEditor('formerName'))
    ]));

    pane.appendChild(section('media', [
      imageEditor(state.logo, T.f.logo, field(T.f.logoCaption, txt('logoCaption', ''))),
      imageEditor(state.image, T.f.image, field(T.f.imageCaption, txt('imageCaption', '')))
    ]));

    pane.appendChild(section('classification', [
      field(T.f.type, sel('type', typeOpts, typeVis)),
      typeCustom,
      chk('typeLinked', T.f.typeLinked),
      field(T.f.tradedAs, listEditor('tradedAs', 'NYSE: ABC')),
      field(T.f.isin, txt('isin', '')),
      field(T.f.industry, listEditor('industry'))
    ]));
    typeVis(state.type);

    pane.appendChild(section('history', [
      dateEditor('founded'),
      field(T.f.founders, listEditor('founders')),
      field(T.f.predecessor, txt('predecessor', '')),
      dateEditor('defunct'),
      field(T.f.fate, txt('fate', '')),
      field(T.f.successor, txt('successor', ''))
    ]));

    pane.appendChild(section('location', [
      h('div', { class: 'row2' }, field(T.f.hqCity, txt('hqCity', T.ph.city)), field(T.f.hqCountry, txt('hqCountry', T.ph.country))),
      countEditor('numLocations'),
      field(T.f.areaServed, listEditor('areaServed'))
    ]));

    pane.appendChild(section('people', [peopleEditor()]));

    pane.appendChild(section('offer', [
      field(T.f.products, listEditor('products')),
      field(T.f.brands, listEditor('brands')),
      field(T.f.services, listEditor('services')),
      field(T.f.production, txt('production', ''))
    ]));

    pane.appendChild(section('finance', [countEditor('employees')].concat(R.moneyKeys.map(moneyEditor))));

    pane.appendChild(section('structure', [
      field(T.f.parent, txt('parent', '')),
      field(T.f.owner, listEditor('owner')),
      field(T.f.members, txt('members', '')),
      field(T.f.divisions, listEditor('divisions')),
      field(T.f.subsidiaries, listEditor('subsidiaries'))
    ]));

    pane.appendChild(section('web', [
      field(T.f.website, txt('website', T.ph.website)),
      field(T.f.slogan, txt('slogan', '')),
      field(T.f.footnotes, ta(state, 'footnotes', '', 2))
    ]));

    pane.appendChild(section('custom', [rowsEditor(state.custom, positionOptions)], state.custom.length ? String(state.custom.length) : ''));
    pane.appendChild(section('labels', [labelsEditor()]));
    pane.appendChild(section('appearance', appearanceEditor()));
  }

  /* ---------- Page tab ---------- */
  function sectionOptions(withBottom) {
    var o = [['lead', T.boxes.whereLead]];
    state.page.sections.forEach(function (x, i) {
      o.push([x.id, (x.level === 3 ? '— ' : '') + (R.plain(x.title) || '§ ' + (i + 1))]);
    });
    if (withBottom) o.push(['bottom', T.boxes.whereBottom]);
    return o;
  }

  function pageForm(pane) {
    var pg = state.page, PT = I18N[state.look.boxLang].page, TP = T.page;
    pane.appendChild(hintBox(T.pageHint));
    pane.appendChild(h('div', { class: 'gen-bar' },
      h('button', { type: 'button', class: 'btn primary', onclick: function () {
        if (!confirm(TP.confirmGenerate)) return;
        R.applyGenerated(state); buildForm(true);
      } }, '✦ ' + TP.generate)));

    pane.appendChild(section('pageSite', [
      h('div', { class: 'row2' }, field(TP.site, inp(pg, 'site', PT.site)), field(TP.tagline, inp(pg, 'tagline', PT.tagline))),
      field(TP.from, inp(pg, 'from', PT.from), TP.fromHint),
      field(T.boxLang, selO(state.look, 'boxLang', LANGS.map(function (l) { return [l, I18N[l].name]; }), function () { buildForm(true); }))
    ]));

    pane.appendChild(section('pageArticle', [
      field(TP.title, inp(pg, 'title', R.plain(state.name) || TP.titleHint), TP.titleHint),
      field(TP.hatnote, inp(pg, 'hatnote', '')),
      field(TP.lead, ta(pg, 'lead', '', 7)),
      h('div', { class: 'inline wrap' }, chkO(pg, 'mainBox', TP.mainBox, true), chkO(pg, 'toc', TP.toc, true))
    ]));

    var secWrap = h('div', { class: 'list' });
    function drawSecs() {
      secWrap.innerHTML = '';
      if (!pg.sections.length) secWrap.appendChild(h('div', { class: 'empty-note' }, TP.sectionsEmpty));
      pg.sections.forEach(function (x, i) {
        if (!x.id) x.id = R.uid('s');
        var lvl = h('select', { 'aria-label': TP.level }, h('option', { value: '2' }, TP.level2), h('option', { value: '3' }, TP.level3));
        lvl.value = String(x.level === 3 ? 3 : 2);
        lvl.addEventListener('change', function () { x.level = +lvl.value; item.classList.toggle('lvl3', x.level === 3); changed(); });
        var title = inp(x, 'title', TP.secTitle); title.setAttribute('aria-label', TP.secTitle);
        var body = ta(x, 'body', TP.secBody, 6); body.setAttribute('aria-label', TP.secBody);
        var item = h('div', { class: 'custom-item section-item' + (x.level === 3 ? ' lvl3' : '') },
          h('div', { class: 'custom-top' }, lvl, rowTools(pg.sections, i, drawSecs)), title, body);
        secWrap.appendChild(item);
      });
      secWrap.appendChild(h('button', { type: 'button', class: 'add-btn', onclick: function () {
        pg.sections.push({ id: R.uid('s'), level: 2, title: '', body: '' }); drawSecs(); changed();
        var t = secWrap.querySelectorAll('.section-item input'); if (t.length) t[t.length - 1].focus();
      } }, '+ ' + TP.addSection));
    }
    drawSecs();
    pane.appendChild(section('pageSections', [secWrap], String(pg.sections.length || '')));

    pane.appendChild(section('pageFooter', [
      field(TP.categories, listEditor(function () { return state.page.categories; })),
      field(TP.lastEdited, inp(pg, 'lastEdited', '')),
      field(TP.footer, ta(pg, 'footer', PT.footer, 3))
    ]));
  }

  /* ---------- Boxes tab ---------- */
  function boxesForm(pane) {
    var pg = state.page, TB = T.boxes;
    pane.appendChild(hintBox(TB.hint));
    var wrap = h('div', { class: 'list' });
    var aligns = ['right', 'left', 'none'].map(function (k) { return [k, T.floats[k]]; });
    function draw() {
      wrap.innerHTML = '';
      if (!pg.boxes.length) wrap.appendChild(h('div', { class: 'empty-note' }, TB.empty));
      pg.boxes.forEach(function (b, i) {
        if (!b.id) b.id = R.uid('b');
        var body = [];
        if (b.kind !== 'navbox') body.push(field(TB.where, selO(b, 'where', sectionOptions(true))));
        switch (b.kind) {
          case 'infobox':
            if (!b.rows) b.rows = [];
            if (!b.image) b.image = { src: '', file: '', width: 220, alt: '' };
            body.push(field(TB.title, inp(b, 'title', '')),
              h('div', { class: 'row2' }, field(TB.align, selO(b, 'align', aligns)), field(TB.width, inp(b, 'width', '22', 'number'))),
              h('div', { class: 'row2' }, field(T.titleBg, colorField(b, 'titleBg', '#f8f9fa')), field(T.titleColor, colorField(b, 'titleColor', '#202122'))),
              imageEditor(b.image, TB.image, field(TB.caption, inp(b, 'caption', ''))),
              field(TB.rows, rowsEditor(b.rows, null)));
            break;
          case 'message':
            body.push(field(TB.style, selO(b, 'style', Object.keys(TB.styles).map(function (k) { return [k, TB.styles[k]]; }))),
              field(TB.text, ta(b, 'text', '', 3)));
            break;
          case 'quote':
            body.push(field(TB.text, ta(b, 'text', '', 3)), field(TB.author, inp(b, 'author', '')),
              h('div', { class: 'row2' }, field(TB.align, selO(b, 'align', aligns)), field(TB.width, inp(b, 'width', '22', 'number'))));
            break;
          case 'image':
            if (!b.image) b.image = { src: '', file: '', width: 220, alt: '' };
            body.push(imageEditor(b.image, null, field(TB.caption, inp(b, 'caption', ''))), field(TB.align, selO(b, 'align', aligns)));
            break;
          case 'table':
            body.push(field(TB.title, inp(b, 'title', '')), field(TB.tableData, ta(b, 'text', 'A | B | C\n1 | 2 | 3', 6)));
            break;
          case 'navbox':
            body.push(field(TB.title, inp(b, 'title', '')), field(TB.navGroups, ta(b, 'text', 'Label: item 1; item 2', 5)),
              field(T.titleBg, colorField(b, 'titleBg', '#ccccff')));
            break;
        }
        var det = h('details', { class: 'box-item' + (b.kind === 'navbox' ? '' : ''), open: b._open ? true : null },
          h('summary', null, h('span', { class: 'box-kind' }, TB.kinds[b.kind] || b.kind),
            h('span', { class: 'box-sub' }, R.plain(b.title || b.text || b.caption || '').slice(0, 40)),
            h('span', { class: 'box-tools', onclick: function (e) { e.preventDefault(); } }, rowTools(pg.boxes, i, draw))),
          h('div', { class: 'box-body' }, body));
        det.addEventListener('toggle', function () { b._open = det.open; });
        wrap.appendChild(det);
      });
      var kindSel = h('select', { 'aria-label': TB.add }, Object.keys(TB.kinds).map(function (k) { return h('option', { value: k }, TB.kinds[k]); }));
      wrap.appendChild(h('div', { class: 'add-row box-add' }, kindSel, h('button', { type: 'button', class: 'btn small primary', onclick: function () {
        var k = kindSel.value;
        var nb = { id: R.uid('b'), kind: k, where: k === 'navbox' ? 'bottom' : 'lead', align: 'right', width: k === 'quote' ? 20 : 22, title: '', text: '', _open: true };
        if (k === 'message') nb.style = 'content';
        if (k === 'infobox') nb.rows = [{ kind: 'row', label: '', value: '' }];
        pg.boxes.push(nb); draw(); changed();
      } }, '+ ' + TB.add)));
    }
    draw();
    pane.appendChild(section('boxes', [wrap], String(pg.boxes.length || '')));
  }

  /* ---------- Notes tab ---------- */
  function notesForm(pane) {
    var pg = state.page, TN = T.notes, PT = I18N[state.look.boxLang].page;
    pane.appendChild(hintBox(TN.hint));
    var wrap = h('div', { class: 'list' });
    function code(r, i) { return '{{ref|' + ((r.key || '').trim() || (i + 1)) + '}}'; }
    function draw() {
      wrap.innerHTML = '';
      if (!pg.refs.length) wrap.appendChild(h('div', { class: 'empty-note' }, TN.empty));
      pg.refs.forEach(function (r, i) {
        if (!r.group) r.group = 'ref';
        var codeEl = h('code', { class: 'ref-code' }, code(r, i));
        var key = inp(r, 'key', String(i + 1), 'text', function () { codeEl.textContent = code(r, i); });
        key.setAttribute('aria-label', TN.key);
        var grp = selO(r, 'group', [['ref', TN.groups.ref], ['note', TN.groups.note]], function () { draw(); });
        var text = ta(r, 'text', TN.text, 2); text.setAttribute('aria-label', TN.text);
        wrap.appendChild(h('div', { class: 'custom-item ref-item' },
          h('div', { class: 'ref-top' }, h('span', { class: 'ref-num' }, (function () { var n = pg.refs.slice(0, i + 1).filter(function (x) { return (x.group === 'note') === (r.group === 'note'); }).length; return (r.group === 'note' ? R.letter(n) : n) + '.'; })()), key, grp, rowTools(pg.refs, i, draw)),
          text,
          h('div', { class: 'ref-use' }, TN.use + ' ', codeEl,
            h('button', { type: 'button', class: 'btn small', onclick: function () { copyText(code(r, i)); } }, T.copy))));
      });
      wrap.appendChild(h('button', { type: 'button', class: 'add-btn', onclick: function () {
        pg.refs.push({ key: '', group: 'ref', text: '' }); draw(); changed();
        var t = wrap.querySelectorAll('.ref-item textarea'); if (t.length) t[t.length - 1].focus();
      } }, '+ ' + TN.add));
    }
    draw();
    pane.appendChild(section('notes', [
      wrap,
      h('div', { class: 'row2' }, field(TN.notesTitle, inp(pg, 'notesTitle', PT.notes)), field(TN.refsTitle, inp(pg, 'refsTitle', PT.refs))),
      h('div', { class: 'row2' }, field(TN.cols, selO(pg, 'refCols', [['1', '1'], ['2', '2'], ['3', '3']])), h('div', { class: 'f end' }, chkO(pg, 'showUncited', TN.showUncited, true)))
    ], String(pg.refs.length || '')));
  }

  /* ------------------------------------------------------------------ */
  /* Form assembly                                                       */
  /* ------------------------------------------------------------------ */
  function buildForm(keepScroll) {
    var pane = $('#form');
    var scroller = $('.pane-form');
    var scroll = scroller.scrollTop;
    pane.innerHTML = '';
    document.querySelectorAll('.etab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-etab') === prefs.etab)); });
    ({ company: companyForm, page: pageForm, boxes: boxesForm, notes: notesForm }[prefs.etab] || companyForm)(pane);
    pane.appendChild(h('div', { class: 'app-footer' },
      h('div', null, h('strong', null, T.footer)),
      h('div', null, T.disclaimer),
      h('div', null, T.autosave + ' ✓')));
    scroller.scrollTop = keepScroll ? scroll : 0;
    changed();
  }

  /* ------------------------------------------------------------------ */
  /* Preview                                                             */
  /* ------------------------------------------------------------------ */
  function renderPreview() {
    var stage = $('#stage');
    var page = prefs.view === 'page';
    stage.className = 'wce-stage' + (prefs.theme === 'dark' ? ' night' : '') + (page ? ' is-page' : ' is-bare');
    stage.innerHTML = page ? R.renderPage(state) : R.render(state);
    var frame = $('#stage-frame');
    frame.style.zoom = prefs.zoom === 100 ? '' : String(prefs.zoom / 100);
    frame.classList.toggle('is-page', page);
    $('#btn-html').style.display = page ? '' : 'none';
  }

  /* ------------------------------------------------------------------ */
  /* Code panels                                                         */
  /* ------------------------------------------------------------------ */
  function wikitext() {
    if (prefs.flavor === 'article') return R.wikitextArticle(state);
    return R.convertRefs(R.wikitext(state, prefs.flavor), state.page.refs);
  }
  function refreshCode() {
    if (prefs.tab === 'wikitext') $('#wikitext').value = wikitext();
    if (prefs.tab === 'json' && document.activeElement !== $('#json')) $('#json').value = JSON.stringify(state, null, 2);
  }

  function showTab(tab) {
    prefs.tab = tab; savePrefs();
    ['preview', 'wikitext', 'json'].forEach(function (t) {
      $('#tab-' + t).setAttribute('aria-selected', String(t === tab));
      $('#panel-' + t).classList.toggle('active', t === tab);
    });
    $('#preview-tools').style.display = tab === 'preview' ? '' : 'none';
    refreshCode();
  }

  /* ------------------------------------------------------------------ */
  /* Exports                                                             */
  /* ------------------------------------------------------------------ */
  function exportPNG() {
    var page = prefs.view === 'page';
    var target = page ? $('#stage .wp-page') : $('#stage table.ib');
    if (!target || typeof window.html2canvas !== 'function') { toast(T.pngFail); return; }
    var hasExternal = [state.logo.src, state.image.src].some(function (s) { return s && /^https?:/i.test(s); });
    var frame = $('#stage-frame');
    var oldZoom = frame.style.zoom;
    frame.style.zoom = '';
    var btn = $('#btn-png');
    btn.disabled = true;
    window.html2canvas(target, {
      scale: prefs.scale,
      backgroundColor: page ? (prefs.theme === 'dark' ? '#101418' : '#ffffff') : null,
      useCORS: true, logging: false, imageTimeout: 15000
    }).then(function (canvas) {
      canvas.toBlob(function (blob) {
        if (!blob) { toast(T.pngFail); return; }
        download(blob, slug(state.name) + (page ? '-page' : '-infobox') + '.png');
        toast(hasExternal ? T.pngCors : T.pngDone, hasExternal ? 5000 : 2200);
      }, 'image/png');
    }).catch(function (e) {
      console.error(e);
      toast(T.pngFail + (hasExternal ? ' ' + T.pngCors : ''), 5000);
    }).then(function () { frame.style.zoom = oldZoom; btn.disabled = false; });
  }

  function collectCSS() {
    var out = [];
    Array.prototype.forEach.call(document.styleSheets, function (sh) {
      if (!sh.href || !/(infobox|page)\.css/.test(sh.href)) return;
      try { Array.prototype.forEach.call(sh.cssRules, function (r) { out.push(r.cssText); }); } catch (e) { /* file:// may block */ }
    });
    return out.join('\n');
  }

  function exportHTML() {
    var L = state.look.boxLang;
    var title = R.plain(state.page.title) || R.plain(state.name) || 'Page';
    var night = prefs.theme === 'dark';
    var html = '<!DOCTYPE html>\n<html lang="' + L + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + R.esc(title) + ' — ' + R.esc(state.page.site || I18N[L].page.site) + '</title>\n' +
      '<meta name="generator" content="Wikibox Corporate Emulator — Powered by Patheon Team">\n<style>\nbody{margin:0;background:' + (night ? '#101418' : '#fff') + '}\n' + collectCSS() + '\n</style>\n</head>\n<body>\n<div class="wce-stage is-page' + (night ? ' night' : '') + '">\n' +
      R.renderPage(state) + '\n</div>\n<script>document.addEventListener("click",function(e){var a=e.target.closest("a.ib-wl");if(a)e.preventDefault();});</' + 'script>\n</body>\n</html>\n';
    download(new Blob([html], { type: 'text/html;charset=utf-8' }), slug(state.name) + '.html');
    toast(T.htmlDone);
  }

  /* ------------------------------------------------------------------ */
  /* Load / save                                                         */
  /* ------------------------------------------------------------------ */
  function replaceState(data) {
    state = data && data.page ? R.normalize(data, LANG) : R.normalize(data, LANG);
    buildForm(false);
  }

  function slots() { return readJSON(LS_SLOTS) || {}; }

  function drawSlots() {
    var list = $('#slot-list');
    list.innerHTML = '';
    var s = slots();
    var names = Object.keys(s).sort(function (a, b) { return (s[b].savedAt || 0) - (s[a].savedAt || 0); });
    if (!names.length) { list.appendChild(h('div', { class: 'empty-note' }, T.noSlots)); return; }
    names.forEach(function (n) {
      var d = s[n].savedAt ? new Date(s[n].savedAt).toLocaleString(I18N[LANG].locale, { dateStyle: 'short', timeStyle: 'short' }) : '';
      list.appendChild(h('div', { class: 'slot' },
        h('span', { class: 'slot-name', title: n }, n),
        h('span', { class: 'slot-date' }, d),
        h('button', { type: 'button', class: 'btn small primary', onclick: function () {
          replaceState(slots()[n].data); $('#dlg-save').close(); toast(T.jsonApplied);
        } }, T.load),
        h('button', { type: 'button', class: 'btn small danger', onclick: function () {
          if (!confirm(T.confirmDelete)) return;
          var all = slots(); delete all[n]; writeJSON(LS_SLOTS, all); drawSlots();
        } }, T.del)));
    });
  }

  function saveSlot() {
    var name = $('#slot-name').value.trim() || R.plain(state.name) || 'Infobox';
    var all = slots();
    if (all[name] && !confirm(T.confirmOverwrite)) return;
    all[name] = { savedAt: Date.now(), data: JSON.parse(JSON.stringify(state)) };
    if (writeJSON(LS_SLOTS, all)) { toast(T.saved); drawSlots(); }
    else toast(T.storageFull, 5000);
  }

  function exportJSON() {
    download(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), slug(state.name) + '.wikibox.json');
  }

  function importJSONFile(file) {
    var rd = new FileReader();
    rd.onload = function () {
      try { replaceState(JSON.parse(rd.result)); toast(T.jsonApplied); if ($('#dlg-save').open) $('#dlg-save').close(); }
      catch (e) { toast(T.jsonInvalid); }
    };
    rd.readAsText(file);
  }

  /* ------------------------------------------------------------------ */
  /* Static shell wiring                                                 */
  /* ------------------------------------------------------------------ */
  function wire() {
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var v = el.getAttribute('data-t').split('.').reduce(function (o, k) { return o && o[k]; }, T);
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-t-title]').forEach(function (el) {
      var v = T[el.getAttribute('data-t-title')]; if (v) { el.title = v; el.setAttribute('aria-label', v); }
    });

    // Language switcher
    var ls = $('#lang-switch');
    LANGS.forEach(function (l) {
      ls.appendChild(h('a', { href: '../' + l + '/', hreflang: I18N[l].locale, 'aria-current': String(l === LANG), title: I18N[l].name }, l.toUpperCase()));
    });

    // Examples
    var ex = $('#examples');
    ex.appendChild(h('option', { value: '' }, T.exampleLoad));
    var groups = {};
    PRESETS.list.forEach(function (p) {
      var g = p.group || 'own';
      if (!groups[g]) { groups[g] = h('optgroup', { label: T.exGroups[g] }); ex.appendChild(groups[g]); }
      groups[g].appendChild(h('option', { value: p.id }, p.name + ' — ' + (p.desc[LANG] || p.desc.en)));
    });
    ex.addEventListener('change', function () {
      var id = ex.value; ex.value = '';
      if (!id || !confirm(T.confirmPreset)) return;
      state = presetState(id);
      buildForm(false);
    });

    $('#btn-new').addEventListener('click', function () {
      if (!confirm(T.confirmNew)) return;
      var b = R.blank(LANG);
      b.look.boxLang = state.look.boxLang;
      replaceState(b);
    });

    // Editor tabs
    document.querySelectorAll('.etab').forEach(function (b) {
      b.addEventListener('click', function () { prefs.etab = b.getAttribute('data-etab'); savePrefs(); buildForm(false); });
    });

    // Save dialog
    var dlg = $('#dlg-save');
    $('#btn-save').addEventListener('click', function () {
      $('#slot-name').value = R.plain(state.name) || '';
      drawSlots();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    $('#dlg-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $('#slot-save').addEventListener('click', saveSlot);
    $('#slot-name').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); saveSlot(); } });
    $('#dlg-export').addEventListener('click', exportJSON);
    $('#dlg-import').addEventListener('click', function () { $('#json-file').click(); });
    $('#json-file').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (f) importJSONFile(f); this.value = '';
    });

    // Tabs
    ['preview', 'wikitext', 'json'].forEach(function (t) {
      $('#tab-' + t).addEventListener('click', function () { showTab(t); });
    });

    // Preview tools
    function seg(id, key, val) {
      var b = $(id);
      b.setAttribute('aria-pressed', String(prefs[key] === val));
      b.addEventListener('click', function () {
        prefs[key] = val; savePrefs();
        b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        renderPreview();
      });
    }
    seg('#theme-light', 'theme', 'light');
    seg('#theme-dark', 'theme', 'dark');
    seg('#view-box', 'view', 'box');
    seg('#view-page', 'view', 'page');
    var zoom = $('#zoom');
    zoom.value = String(prefs.zoom);
    zoom.addEventListener('change', function () { prefs.zoom = +zoom.value; savePrefs(); renderPreview(); });
    var scale = $('#scale');
    scale.value = String(prefs.scale);
    scale.addEventListener('change', function () { prefs.scale = +scale.value; savePrefs(); });
    $('#btn-png').addEventListener('click', exportPNG);
    $('#btn-html').addEventListener('click', exportHTML);

    // Links inside the preview never navigate away
    $('#stage').addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (a.classList.contains('ib-wl') || href === '#') { e.preventDefault(); return; }
      if (href.charAt(0) === '#') {
        e.preventDefault();
        var t = document.getElementById(decodeURIComponent(href.slice(1)));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Wikitext panel
    var flav = $('#flavor');
    flav.appendChild(h('option', { value: 'company' }, T.wtCompany));
    flav.appendChild(h('option', { value: 'generic' }, T.wtGeneric));
    flav.appendChild(h('option', { value: 'article' }, T.wtArticle));
    flav.value = prefs.flavor;
    flav.addEventListener('change', function () { prefs.flavor = flav.value; savePrefs(); refreshCode(); });
    $('#wt-copy').addEventListener('click', function () { copyText($('#wikitext').value); });
    $('#wt-download').addEventListener('click', function () {
      download(new Blob([$('#wikitext').value], { type: 'text/plain;charset=utf-8' }), slug(state.name) + (prefs.flavor === 'article' ? '-article' : '-infobox') + '.wiki.txt');
    });

    // JSON panel
    $('#json-apply').addEventListener('click', function () {
      try { replaceState(JSON.parse($('#json').value)); toast(T.jsonApplied); } catch (e) { toast(T.jsonInvalid); }
    });
    $('#json-copy').addEventListener('click', function () { copyText(JSON.stringify(state, null, 2)); });
    $('#json-download').addEventListener('click', exportJSON);
    $('#json-import').addEventListener('click', function () { $('#json-file').click(); });

    // Mobile toggle
    var mt = $('#btn-mobile');
    mt.addEventListener('click', function () {
      var on = document.body.classList.toggle('show-preview');
      mt.textContent = on ? T.editor : T.tabPreview;
      window.scrollTo(0, 0);
    });
    mt.textContent = T.tabPreview;

    // Drag & drop JSON anywhere
    document.addEventListener('dragover', function (e) { if (e.dataTransfer && Array.from(e.dataTransfer.types || []).indexOf('Files') >= 0) e.preventDefault(); });
    document.addEventListener('drop', function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && /\.json$/i.test(f.name)) { e.preventDefault(); importJSONFile(f); }
    });

    // Ctrl/Cmd+S → save dialog
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); $('#btn-save').click(); }
    });
  }

  wire();
  buildForm(false);
  showTab(prefs.tab === 'wikitext' || prefs.tab === 'json' ? prefs.tab : 'preview');
})();
