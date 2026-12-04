/*!
 * Wikibox Corporate Emulator — wiki-style page: renderer, extra boxes, article wikitext, generator
 * Powered by Patheon Team
 */
(function () {
  'use strict';

  var I18N = window.WCE_I18N;
  var R = window.WCE;
  var esc = R.esc, str = R.str, md = R.md;

  function P(s) { return I18N[s.look.boxLang] || I18N.en; }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function uid(p) { return (p || 'x') + Math.random().toString(36).slice(2, 9); }
  function slugId(t, used) {
    var b = R.plain(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\wЀ-ӿ]+/g, '_').replace(/^_+|_+$/g, '') || 'section';
    var id = b, i = 2;
    while (used[id]) id = b + '_' + (i++);
    used[id] = 1;
    return id;
  }

  /* ------------------------------------------------------------------ */
  /* Block text: paragraphs, lists                                       */
  /* ------------------------------------------------------------------ */
  function blocks(text) {
    var lines = String(text || '').replace(/\r/g, '').split('\n');
    var out = [], para = [], list = null;
    function flushP() { if (para.length) { out.push('<p>' + md(para.join(' ')) + '</p>'); para = []; } }
    function flushL() {
      if (list) { out.push('<' + list.tag + '>' + list.items.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</' + list.tag + '>'); list = null; }
    }
    lines.forEach(function (ln) {
      var m = /^\s*([*#])\s*(.*)$/.exec(ln);
      if (m) {
        flushP();
        var tag = m[1] === '#' ? 'ol' : 'ul';
        if (!list || list.tag !== tag) { flushL(); list = { tag: tag, items: [] }; }
        list.items.push(m[2]);
      } else if (!ln.trim()) { flushP(); flushL(); }
      else { flushL(); para.push(ln.trim()); }
    });
    flushP(); flushL();
    return out.join('');
  }

  /* ------------------------------------------------------------------ */
  /* Extra boxes                                                          */
  /* ------------------------------------------------------------------ */
  var AMBOX_COLORS = { notice: '#36c', content: '#f28500', style: '#fc3', delete: '#b32424', move: '#9932cc', protection: '#a2a9b1' };
  function amboxIcon(style) {
    var c = AMBOX_COLORS[style] || '#36c';
    var glyph = style === 'notice' ? 'i' : '!';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="' + c + '"/>' +
      '<text x="20" y="27.5" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#fff">' + glyph + '</text></svg>';
  }

  function parseTable(text) {
    var rows = String(text || '').replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); });
    var sep = rows.some(function (r) { return r.indexOf('|') >= 0; }) ? '|' : (rows.some(function (r) { return r.indexOf('\t') >= 0; }) ? '\t' : ';');
    return rows.map(function (r) {
      return r.replace(/\[\[[^\]]*\]\]|\{\{[^}]*\}\}/g, function (m) { return m.replace(/\|/g, '\u0003'); })
        .split(sep).map(function (c) { return c.replace(/\u0003/g, '|').trim(); });
    });
  }

  function parseGroups(text) {
    return String(text || '').replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); }).map(function (l) {
      var i = l.indexOf(':');
      if (i < 0 || /^https?$/i.test(l.slice(0, i).trim())) return { label: '', items: splitItems(l) };
      return { label: l.slice(0, i).trim(), items: splitItems(l.slice(i + 1)) };
    });
  }
  function splitItems(t) {
    return t.replace(/\[\[[^\]]*\]\]/g, function (m) { return m.replace(/;/g, '\u0003'); }).split(/;|·/).map(function (x) { return x.replace(/\u0003/g, ';').trim(); }).filter(Boolean);
  }

  function renderBox(b, s) {
    var align = b.align === 'left' ? 'left' : (b.align === 'none' ? 'none' : 'right');
    switch (b.kind) {
      case 'infobox': {
        var rows = [];
        if (str(b.title)) {
          var st = [];
          if (b.titleBg) st.push('background-color:' + esc(b.titleBg));
          if (b.titleColor) st.push('color:' + esc(b.titleColor));
          rows.push('<tr><th colspan="2" class="ib-above"' + (st.length ? ' style="' + st.join(';') + '"' : '') + '>' + md(b.title) + '</th></tr>');
        }
        rows.push(R.imageHtml(b.image, b.caption));
        (b.rows || []).forEach(function (r) {
          if (r.kind === 'header') { if (str(r.label)) rows.push('<tr><th colspan="2" class="ib-header"' + (s.look.headerBg ? ' style="background-color:' + esc(s.look.headerBg) + '"' : '') + '>' + md(r.label) + '</th></tr>'); return; }
          if (!str(r.value)) return;
          if (r.kind === 'full' || !str(r.label)) { rows.push('<tr><td colspan="2" class="ib-full">' + R.customValueHtml(r.value) + '</td></tr>'); return; }
          rows.push('<tr><th scope="row" class="ib-label">' + md(r.label) + '</th><td class="ib-data">' + R.customValueHtml(r.value) + '</td></tr>');
        });
        if (rows.join('') === '') return '';
        var w = Math.max(10, Math.min(60, +b.width || 22));
        return '<table class="ib ib-extra ib-float-' + align + '" style="width:' + w + 'em"><tbody>' + rows.join('') + '</tbody></table>';
      }
      case 'message': {
        if (!str(b.text)) return '';
        var sty = AMBOX_COLORS[b.style] ? b.style : 'notice';
        return '<table class="ambox ambox-' + sty + '"><tbody><tr><td class="ambox-image">' + amboxIcon(sty) + '</td><td class="ambox-text">' + md(b.text) + '</td></tr></tbody></table>';
      }
      case 'quote': {
        if (!str(b.text)) return '';
        var qw = Math.max(10, Math.min(60, +b.width || 22));
        return '<div class="quotebox q-' + align + '" style="width:' + qw + 'em"><blockquote>' + md(b.text) + '</blockquote>' +
          (str(b.author) ? '<div class="quotebox-cite">— ' + md(b.author) + '</div>' : '') + '</div>';
      }
      case 'image': {
        if (!b.image || !str(b.image.src)) return '';
        var iw = Math.max(40, Math.min(600, +b.image.width || 220));
        return '<figure class="thumb t' + align + '" style="width:' + (iw + 2) + 'px"><img src="' + esc(b.image.src) + '" alt="' + esc(b.image.alt || '') +
          '" style="width:' + iw + 'px" crossorigin="anonymous" referrerpolicy="no-referrer">' +
          (str(b.caption) ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
      }
      case 'table': {
        var data = parseTable(b.text);
        if (!data.length) return '';
        var head = data[0], body = data.slice(1);
        return '<table class="wikitable">' + (str(b.title) ? '<caption>' + md(b.title) + '</caption>' : '') +
          '<thead><tr>' + head.map(function (c) { return '<th>' + md(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          body.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + md(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table>';
      }
      case 'navbox': {
        var g = parseGroups(b.text);
        if (!g.length && !str(b.title)) return '';
        return '<div class="navbox"><table><tbody>' +
          (str(b.title) ? '<tr><th colspan="2" class="navbox-title"' + (b.titleBg ? ' style="background-color:' + esc(b.titleBg) + '"' : '') + '>' + md(b.title) + '</th></tr>' : '') +
          g.map(function (x, i) {
            var items = x.items.map(function (it) { return '<li>' + md(it) + '</li>'; }).join('');
            return '<tr>' + (x.label ? '<th class="navbox-group">' + md(x.label) + '</th>' : '') +
              '<td class="navbox-list ' + (i % 2 ? 'navbox-even' : 'navbox-odd') + '"' + (x.label ? '' : ' colspan="2"') + '><ul>' + items + '</ul></td></tr>';
          }).join('') + '</tbody></table></div>';
      }
    }
    return '';
  }

  /* ------------------------------------------------------------------ */
  /* Page                                                                */
  /* ------------------------------------------------------------------ */
  var SITE_MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="50" height="50" aria-hidden="true">' +
    '<circle cx="25" cy="25" r="23" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<g fill="currentColor"><rect x="13" y="30" width="5" height="10"/><rect x="20" y="22" width="5" height="18"/><rect x="27" y="14" width="5" height="26"/><rect x="34" y="25" width="5" height="15"/></g>' +
    '<rect x="10" y="40" width="31" height="2" fill="currentColor"/></svg>';

  function todayText(L, fmt) {
    var d = new Date();
    return I18N[L].date({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }, fmt);
  }

  function boxesFor(pg, where) {
    return (pg.boxes || []).filter(function (b) { return (b.where || 'lead') === where && b.kind !== 'navbox'; });
  }

  function sectionContent(s, pg, where, bodyHtml, includeMain) {
    var bx = boxesFor(pg, where);
    var msgs = bx.filter(function (b) { return b.kind === 'message'; }).map(function (b) { return renderBox(b, s); }).join('');
    var floats = (includeMain ? R.render(s) : '') +
      bx.filter(function (b) { return /^(infobox|quote|image)$/.test(b.kind); }).map(function (b) { return renderBox(b, s); }).join('');
    var body = bodyHtml();
    var tables = bx.filter(function (b) { return b.kind === 'table'; }).map(function (b) { return renderBox(b, s); }).join('');
    return msgs + floats + body + tables;
  }

  function refList(list, group, cols) {
    if (!list.length) return '';
    var c = Math.max(1, Math.min(4, +cols || 1));
    return '<div class="reflist' + (c > 1 ? ' reflist-cols' : '') + '"' + (c > 1 ? ' style="column-count:' + c + '"' : '') + '><ol class="references' + (group === 'note' ? ' refs-alpha' : '') + '">' +
      list.map(function (e) {
        var back;
        if (e.uses > 1) {
          back = '<span class="cite-backlink">^ ' + Array.apply(null, Array(e.uses)).map(function (x, i) {
            return '<a href="#cite_ref-' + group + '-' + e.n + '-' + (i + 1) + '"><sup><i><b>' + R.letter(i + 1) + '</b></i></sup></a>';
          }).join(' ') + '</span> ';
        } else if (e.uses === 1) back = '<span class="cite-backlink"><a href="#cite_ref-' + group + '-' + e.n + '-1"><b>^</b></a></span> ';
        else back = '<span class="cite-backlink"><b>^</b></span> ';
        return '<li id="cite_note-' + group + '-' + e.n + '">' + back + '<span class="reference-text">' + (str(e.text) ? R.mdPlain(e.text) : '<span class="ref-missing">' + esc(e.key || '') + '</span>') + '</span></li>';
      }).join('') + '</ol></div>';
  }

  function renderPage(s, opts) {
    opts = opts || {};
    var pg = s.page, L = s.look.boxLang in I18N ? s.look.boxLang : 'en';
    var T = I18N[L].page;
    var site = str(pg.site) || T.site;
    var title = str(pg.title) || R.plain(s.name) || '—';
    var ctx = new R.Cites(pg.refs);

    return R.withCtx(ctx, function () {
      var used = {}, toc = [];
      var secs = (pg.sections || []).filter(function (x) { return str(x.title) || str(x.body); }).map(function (x) {
        var id = slugId(x.title || 'section', used);
        if (str(x.title)) toc.push({ id: id, title: R.plain(x.title), level: x.level === 3 ? 3 : 2 });
        return { sec: x, id: id };
      });

      var content = '';
      content += '<div class="wp-from">' + esc(fill(str(pg.from) || T.from, { site: site })) + '</div>';
      if (str(pg.hatnote)) content += '<div class="hatnote">' + md(pg.hatnote) + '</div>';
      content += sectionContent(s, pg, 'lead', function () { return blocks(pg.lead); }, pg.mainBox !== false);

      secs.forEach(function (o) {
        var x = o.sec, lv = x.level === 3 ? 3 : 2;
        if (str(x.title)) content += '<h' + lv + ' class="wp-h' + lv + '" id="' + esc(o.id) + '">' + md(x.title) + '</h' + lv + '>';
        content += sectionContent(s, pg, x.id, function () { return blocks(x.body); }, false);
      });

      // Bottom boxes (non-navbox) placed before footnotes
      var bottom = boxesFor(pg, 'bottom').map(function (b) { return renderBox(b, s); }).join('');
      content += bottom;

      var lists = ctx.finish(pg.showUncited !== false);
      var notesT = str(pg.notesTitle) || T.notes, refsT = str(pg.refsTitle) || T.refs;
      if (lists.note.length) {
        var nid = slugId(notesT, used);
        toc.push({ id: nid, title: notesT, level: 2 });
        content += '<h2 class="wp-h2" id="' + esc(nid) + '">' + esc(notesT) + '</h2>' + refList(lists.note, 'note', pg.refCols);
      }
      if (lists.ref.length) {
        var rid = slugId(refsT, used);
        toc.push({ id: rid, title: refsT, level: 2 });
        content += '<h2 class="wp-h2" id="' + esc(rid) + '">' + esc(refsT) + '</h2>' + refList(lists.ref, 'ref', pg.refCols);
      }
      content += (pg.boxes || []).filter(function (b) { return b.kind === 'navbox'; }).map(function (b) { return renderBox(b, s); }).join('');

      var cats = R.clean(pg.categories);
      var catHtml = cats.length ? '<div class="wp-catlinks"><a href="#" class="ib-wl">' + esc(T.categories) + '</a>: <ul>' +
        cats.map(function (c) { return '<li><a href="#" class="ib-wl">' + md(c) + '</a></li>'; }).join('') + '</ul></div>' : '';

      var showToc = pg.toc !== false && toc.length > 0;
      var tocHtml = showToc ? '<nav class="wp-toc" aria-label="' + esc(T.contents) + '"><div class="wp-toc-title">' + esc(T.contents) + '</div><ul>' +
        '<li class="toc-l2"><a href="#wp-top">' + esc(T.top) + '</a></li>' +
        toc.map(function (t) { return '<li class="toc-l' + t.level + '"><a href="#' + esc(t.id) + '">' + esc(t.title) + '</a></li>'; }).join('') + '</ul></nav>' : '';

      var last = str(pg.lastEdited) || todayText(L, s.look.dateFormat);
      var footer = '<footer class="wp-footer"><p>' + esc(fill(T.lastEdited, { date: last })) + '</p><p>' + md(str(pg.footer) || T.footer) + '</p></footer>';

      return '<div class="wp-page' + (showToc ? ' has-toc' : '') + '" lang="' + L + '" id="wp-top">' +
        '<header class="wp-header"><div class="wp-logo"><span class="wp-mark">' + SITE_MARK + '</span><span class="wp-wordmark"><span class="wp-sitename">' + esc(site) + '</span>' +
        '<span class="wp-tagline">' + esc(str(pg.tagline) || T.tagline) + '</span></span></div>' +
        '<div class="wp-search"><span class="wp-search-icon">⌕</span>' + esc(fill(T.search, { site: site })) + '</div></header>' +
        '<div class="wp-body">' + tocHtml +
        '<main class="wp-main"><h1 class="wp-title">' + md(title) + '</h1>' +
        '<div class="wp-tabs"><div class="wp-tabs-left"><span class="sel">' + esc(T.article) + '</span><span>' + esc(T.talk) + '</span></div>' +
        '<div class="wp-tabs-right"><span class="sel">' + esc(T.read) + '</span><span>' + esc(T.edit) + '</span><span>' + esc(T.history) + '</span></div></div>' +
        '<div class="wp-content">' + content + '<div class="wp-clear"></div></div>' + catHtml + '</main></div>' + footer + '</div>';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Wikitext                                                            */
  /* ------------------------------------------------------------------ */
  /** Converts {{ref|key}} into real <ref> tags (first use defines, later uses reuse the name). */
  function convertRefs(text, refs) {
    var seen = {};
    var list = refs || [];
    function find(k) {
      for (var i = 0; i < list.length; i++) if (str(list[i].key) === k) return list[i];
      if (/^\d+$/.test(k)) return list[+k - 1] || null;
      return null;
    }
    var out = String(text).replace(/\{\{\s*ref\s*\|([^{}]*)\}\}/gi, function (m, k) {
      k = str(k);
      var r = find(k);
      if (!r) return m;
      var name = (str(r.key) || 'ref' + k).replace(/"/g, '');
      seen[name] = 1;
      if (r.group === 'note') return seen['n:' + name] ? '{{efn|name=' + name + '}}' : (seen['n:' + name] = 1, '{{efn|name=' + name + '|' + str(r.text) + '}}');
      if (seen['r:' + name]) return '<ref name="' + name + '" />';
      seen['r:' + name] = 1;
      return '<ref name="' + name + '">' + str(r.text) + '</ref>';
    });
    return { text: out, used: seen };
  }

  function wtBox(b) {
    var align = b.align === 'left' ? 'left' : (b.align === 'none' ? 'center' : 'right');
    switch (b.kind) {
      case 'infobox': {
        var p = ['{{Infobox', '| title = ' + str(b.title)];
        if (b.image && str(b.image.file)) p.push('| image = [[File:' + str(b.image.file) + '|frameless|' + (b.image.width || 220) + 'px]]');
        if (str(b.caption)) p.push('| caption = ' + str(b.caption));
        var n = 0;
        (b.rows || []).forEach(function (r) {
          if (r.kind === 'header') { if (str(r.label)) { n++; p.push('| header' + n + ' = ' + str(r.label)); } return; }
          var lines = str(r.value).split('\n').map(str).filter(Boolean);
          if (!lines.length) return;
          var v = lines.length > 1 ? R.wtList(lines) : lines[0];
          n++;
          if (r.kind !== 'full' && str(r.label)) p.push('| label' + n + ' = ' + str(r.label));
          p.push('| data' + n + ' = ' + v);
        });
        return p.join('\n') + '\n}}';
      }
      case 'message': return '{{Ambox\n| type = ' + (b.style === 'move' ? 'move' : b.style === 'protection' ? 'protection' : b.style || 'notice') + '\n| text = ' + str(b.text) + '\n}}';
      case 'quote': return '{{Quote box\n| quote = ' + str(b.text) + (str(b.author) ? '\n| source = ' + str(b.author) : '') + '\n| align = ' + align + '\n| width = ' + (+b.width || 22) + 'em\n}}';
      case 'image': return b.image && str(b.image.file) ? '[[File:' + str(b.image.file) + '|thumb|' + (b.align === 'left' ? 'left|' : '') + (b.image.width || 220) + 'px|' + str(b.caption) + ']]' : '';
      case 'table': {
        var d = parseTable(b.text);
        if (!d.length) return '';
        return '{| class="wikitable"\n' + (str(b.title) ? '|+ ' + str(b.title) + '\n' : '') + '! ' + d[0].join(' !! ') + '\n' +
          d.slice(1).map(function (r) { return '|-\n| ' + r.join(' || '); }).join('\n') + '\n|}';
      }
      case 'navbox': {
        var g = parseGroups(b.text), q = ['{{Navbox', '| name = ' + R.plain(b.title || 'Navbox'), '| title = ' + str(b.title)];
        g.forEach(function (x, i) {
          if (x.label) q.push('| group' + (i + 1) + ' = ' + x.label);
          q.push('| list' + (i + 1) + ' = {{Flatlist|\n' + x.items.map(function (it) { return '* ' + it; }).join('\n') + '\n}}');
        });
        return q.join('\n') + '\n}}';
      }
    }
    return '';
  }

  function heading(t, lv) { var e = lv === 3 ? '===' : '=='; return e + ' ' + R.plain(t) + ' ' + e; }

  function wikitextArticle(s) {
    var pg = s.page, L = s.look.boxLang in I18N ? s.look.boxLang : 'en', T = I18N[L].page;
    var out = [];
    function boxesWt(where, kinds) {
      return (pg.boxes || []).filter(function (b) { return (b.where || 'lead') === where && kinds.indexOf(b.kind) >= 0; }).map(wtBox).filter(Boolean);
    }
    out = out.concat(boxesWt('lead', ['message']));
    if (str(pg.hatnote)) out.push(":''" + str(pg.hatnote) + "''");
    if (pg.mainBox !== false) out.push(R.wikitext(s, 'company'));
    out = out.concat(boxesWt('lead', ['infobox', 'quote', 'image']));
    if (str(pg.lead)) out.push(str(pg.lead));
    out = out.concat(boxesWt('lead', ['table']));
    (pg.sections || []).forEach(function (x) {
      if (!str(x.title) && !str(x.body)) return;
      var part = [];
      if (str(x.title)) part.push(heading(x.title, x.level));
      part = part.concat(boxesWt(x.id, ['message', 'infobox', 'quote', 'image']));
      if (str(x.body)) part.push(str(x.body));
      part = part.concat(boxesWt(x.id, ['table']));
      out.push(part.join('\n'));
    });
    out = out.concat(boxesWt('bottom', ['message', 'infobox', 'quote', 'image', 'table']));

    var cv = convertRefs(out.join('\n\n'), pg.refs);
    var used = cv.used, text = cv.text;
    var hasNotes = /\{\{\s*efn/i.test(text) || (pg.showUncited !== false && (pg.refs || []).some(function (r) { return r.group === 'note' && str(r.text); }));
    var hasRefs = /<ref[\s>]/i.test(text) || (pg.showUncited !== false && (pg.refs || []).some(function (r) { return r.group !== 'note' && str(r.text); }));
    var tail = [];
    if (hasNotes) {
      tail.push(heading(str(pg.notesTitle) || T.notes, 2) + '\n{{Notelist}}');
      var unN = (pg.refs || []).filter(function (r) { return r.group === 'note' && str(r.text) && !used['n:' + (str(r.key) || '')]; });
      if (pg.showUncited !== false && unN.length) tail[tail.length - 1] += '\n' + unN.map(function (r) { return '* ' + str(r.text); }).join('\n');
    }
    if (hasRefs) {
      var cols = +pg.refCols > 1 ? '|' + (+pg.refCols) : '';
      tail.push(heading(str(pg.refsTitle) || T.refs, 2) + '\n{{Reflist' + cols + '}}');
      var unR = (pg.refs || []).filter(function (r) { return r.group !== 'note' && str(r.text) && !used['r:' + (str(r.key) || '')]; });
      if (pg.showUncited !== false && unR.length) tail[tail.length - 1] += '\n' + unR.map(function (r) { return '* ' + str(r.text); }).join('\n');
    }
    var nav = (pg.boxes || []).filter(function (b) { return b.kind === 'navbox'; }).map(wtBox);
    var cats = R.clean(pg.categories).map(function (c) { return '[[Category:' + R.plain(c) + ']]'; });
    return [text].concat(tail).concat(nav.length ? [nav.join('\n')] : []).concat(cats.length ? [cats.join('\n')] : []).join('\n\n') + '\n';
  }

  /* ------------------------------------------------------------------ */
  /* Generator: builds a draft article from the company data              */
  /* ------------------------------------------------------------------ */
  function joinList(arr, L, lower) {
    var a = R.clean(arr).map(function (x) { return lower ? lowerDisplay(x) : x; });
    if (!a.length) return '';
    if (a.length === 1) return a[0];
    return a.slice(0, -1).join(', ') + ' ' + I18N[L].conj + ' ' + a[a.length - 1];
  }
  function lowerDisplay(x) {
    if (/^[A-Z]{2,}/.test(R.plain(x))) return x;
    var m = /^\[\[([^\]|]+)\|([^\]]+)\]\]$/.exec(x);
    if (m) return '[[' + m[1] + '|' + lc(m[2]) + ']]';
    m = /^\[\[([^\]|]+)\]\]$/.exec(x);
    if (m) return '[[' + m[1] + '|' + lc(m[1]) + ']]';
    return lc(x);
  }
  function lc(t) { return /^[A-ZÀ-ÖØ-ÞА-ЯЁ][a-zà-öø-ÿа-яё]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }

  function generate(s) {
    var L = s.look.boxLang in I18N ? s.look.boxLang : 'en';
    var G = I18N[L].gen, fmt = s.look.dateFormat;
    function d(o) { var p = R.parseISO(o.date); return p ? I18N[L].date(p, fmt) : str(o.date); }
    var fp = R.parseISO(s.founded.date), dp = R.parseISO(s.defunct.date);
    var name = R.plain(s.name) || '—';
    var people = (s.keyPeople || []).filter(function (p) { return str(p.name); });
    var o = {
      name: name, trade: R.plain(s.tradeName),
      industry: joinList(s.industry, L, L !== 'de'),
      hq: [str(s.hqCity), str(s.hqCountry)].filter(Boolean).join(', '),
      when: d(s.founded), whenHasDay: !!(fp && fp.d), whenY: fp && !fp.m ? fp.y : null,
      place: str(s.founded.place), founders: joinList(s.founders, L),
      employees: str(s.employees.value), employeesYear: str(s.employees.year),
      formerNames: joinList(s.formerName, L), predecessor: str(s.predecessor), successor: str(s.successor),
      defunct: d(s.defunct), defunctY: dp && !dp.m ? dp.y : null, fate: str(s.fate),
      products: joinList(s.products, L, true), services: joinList(s.services, L, true), brands: joinList(s.brands, L),
      area: joinList(s.areaServed, L),
      revenue: str(s.revenue.value), revenueYear: str(s.revenue.year), netIncome: str(s.netIncome.value),
      marketCap: str(s.marketCap.value) + (str(s.marketCap.year) ? ' (' + str(s.marketCap.year) + ')' : ''),
      netWorth: str(s.netWorth.value) + (str(s.netWorth.year) ? ' (' + str(s.netWorth.year) + ')' : ''),
      parent: str(s.parent), owner: joinList(s.owner, L),
      hasSubs: R.clean(s.subsidiaries).length + R.clean(s.divisions).length > 0
    };
    if (!str(s.marketCap.value)) o.marketCap = '';
    if (!str(s.netWorth.value)) o.netWorth = '';

    var refs = [], sections = [], boxes = [];
    var hasFin = R.moneyKeys.some(function (k) { return str(s[k].value); }) || str(s.employees.value);
    if (hasFin) refs.push({ key: 'annual', group: 'ref', text: G.refAnnual(name, o.revenueYear || o.employeesYear) });

    var lead = G.lead(o);
    var hist = G.history(o);
    if (hist) sections.push({ id: uid('s'), level: 2, title: G.sec.history, body: hist });
    var ops = G.operations(o);
    if (ops) sections.push({ id: uid('s'), level: 2, title: G.sec.operations, body: ops });
    if (people.length) sections.push({ id: uid('s'), level: 2, title: G.sec.leadership, body: G.leadership + '\n' + people.map(function (p) { return '* ' + str(p.name) + (str(p.role) ? ' — ' + str(p.role) : ''); }).join('\n') });
    if (hasFin) {
      var fid = uid('s');
      var fin = G.finances(o);
      sections.push({ id: fid, level: 2, title: G.sec.finances, body: fin ? fin + '{{ref|annual}}' : '' });
      var rowsT = [G.colIndicator + ' | ' + G.colValue + ' | ' + G.colYear];
      R.moneyKeys.forEach(function (k) {
        if (str(s[k].value)) rowsT.push(R.labelText(s, k, 1) + ' | ' + str(s[k].value) + ' | ' + str(s[k].year));
      });
      if (str(s.employees.value)) rowsT.push(R.labelText(s, 'employees', 1) + ' | ' + str(s.employees.value) + ' | ' + str(s.employees.year));
      if (rowsT.length > 1) boxes.push({ id: uid('b'), kind: 'table', where: fid, title: G.tableCaption, text: rowsT.join('\n'), generated: true });
    }
    if (o.hasSubs || o.parent || o.owner) {
      var sid = uid('s');
      var subs = R.clean(s.subsidiaries).concat(R.clean(s.divisions));
      sections.push({ id: sid, level: 2, title: G.sec.structure, body: G.structure(o) + (subs.length ? '\n' + subs.map(function (x) { return '* ' + x; }).join('\n') : '') });
    }

    // Navigation box
    var groups = [];
    ['subsidiaries', 'divisions', 'brands', 'products'].forEach(function (k) {
      var a = R.clean(s[k]);
      if (a.length) groups.push(G.navGroups[k] + ': ' + a.join('; '));
    });
    if (groups.length) boxes.push({ id: uid('b'), kind: 'navbox', where: 'bottom', title: name, text: groups.join('\n'), generated: true });

    var cats = [];
    if (fp) cats.push(G.catFounded(fp.y));
    R.clean(s.industry).forEach(function (x) { cats.push(R.plain(x)); });

    return { lead: lead, sections: sections, boxes: boxes, refs: refs, categories: cats };
  }

  /** Applies a generated draft to the state, keeping user boxes and footnotes that were not generated. */
  function applyGenerated(s) {
    var g = generate(s);
    var pg = s.page;
    pg.lead = g.lead;
    pg.sections = g.sections;
    pg.boxes = (pg.boxes || []).filter(function (b) { return !b.generated && (b.where === 'lead' || b.where === 'bottom'); }).concat(g.boxes);
    pg.categories = g.categories;
    var keys = {};
    g.refs.forEach(function (r) { keys[r.key] = 1; });
    pg.refs = g.refs.concat((pg.refs || []).filter(function (r) { return !keys[str(r.key)]; }));
    return s;
  }

  R.renderPage = renderPage;
  R.renderBox = renderBox;
  R.wikitextArticle = wikitextArticle;
  R.convertRefs = function (t, refs) { return convertRefs(t, refs).text; };
  R.generate = generate;
  R.applyGenerated = applyGenerated;
  R.uid = uid;
})();
