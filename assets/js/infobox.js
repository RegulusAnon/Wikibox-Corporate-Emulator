/*!
 * Wikibox Corporate Emulator — infobox renderer & wikitext generator
 * Powered by Patheon Team
 */
(function () {
  'use strict';

  var I18N = window.WCE_I18N;

  /* ------------------------------------------------------------------ */
  /* Default state                                                       */
  /* ------------------------------------------------------------------ */
  function blank(lang) {
    return {
      version: 1,
      name: '',
      nativeName: '', nativeNameLang: '', romanizedName: '',
      formerName: [], tradeName: '',
      logo: { src: '', file: '', width: 220, alt: '' }, logoCaption: '',
      image: { src: '', file: '', width: 250, alt: '' }, imageCaption: '',
      type: 'private', typeCustom: '', typeLinked: true,
      tradedAs: [], isin: '', industry: [],
      predecessor: '',
      founded: { date: '', place: '', age: true },
      founders: [],
      defunct: { date: '', place: '', age: false },
      fate: '', successor: '',
      hqCity: '', hqCountry: '',
      numLocations: { value: '', year: '' },
      areaServed: [],
      keyPeople: [],
      products: [], brands: [], production: '', services: [],
      revenue: { value: '', year: '', trend: 'none' },
      operatingIncome: { value: '', year: '', trend: 'none' },
      netIncome: { value: '', year: '', trend: 'none' },
      aum: { value: '', year: '', trend: 'none' },
      assets: { value: '', year: '', trend: 'none' },
      equity: { value: '', year: '', trend: 'none' },
      ebitda: { value: '', year: '', trend: 'none' },
      marketCap: { value: '', year: '', trend: 'none' },
      netWorth: { value: '', year: '', trend: 'none' },
      owner: [], members: '',
      employees: { value: '', year: '' },
      parent: '', divisions: [], subsidiaries: [],
      slogan: '', website: '', footnotes: '',
      custom: [],
      labels: {},
      hidden: {},
      page: {
        site: '', tagline: '', title: '', from: '', hatnote: '', lead: '',
        sections: [], boxes: [], categories: [], refs: [],
        refsTitle: '', notesTitle: '', refCols: 1, showUncited: true,
        toc: true, mainBox: true, lastEdited: '', footer: ''
      },
      look: {
        boxLang: lang === 'en' ? 'en' : 'pt',
        width: 22,
        fontScale: 88,
        float: 'right',
        titleBg: '',
        titleColor: '',
        headerBg: '#dde3f0',
        dateFormat: 'mdy'
      }
    };
  }

  /** Deep-merge user data into a blank state so older/partial JSON keeps working. */
  function normalize(data, lang) {
    var base = blank(lang);
    if (data && data.look && data.look.boxLang && !I18N[data.look.boxLang]) data.look.boxLang = base.look.boxLang;
    (function merge(t, s) {
      if (!s || typeof s !== 'object') return;
      Object.keys(s).forEach(function (k) {
        var v = s[k];
        if (Array.isArray(v)) t[k] = JSON.parse(JSON.stringify(v));
        else if (v && typeof v === 'object' && t[k] && typeof t[k] === 'object' && !Array.isArray(t[k])) merge(t[k], v);
        else if (v !== undefined) t[k] = v;
      });
    })(base, data);
    return base;
  }

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function clean(arr) { return (arr || []).map(str).filter(Boolean); }

  /* ------------------------------------------------------------------ */
  /* Footnotes / citations                                               */
  /* ------------------------------------------------------------------ */
  var CTX = null;
  var REF_RE = /<ref(?:\s+name\s*=\s*"?([^"\/>]+?)"?)?\s*\/>|<ref(?:\s+name\s*=\s*"?([^">]+?)"?)?\s*>([\s\S]*?)<\/ref>|\{\{\s*(efn|ref)\s*\|([^{}]*)\}\}/gi;

  function letter(n) { var s = ''; while (n > 0) { n--; s = String.fromCharCode(97 + (n % 26)) + s; n = Math.floor(n / 26); } return s; }

  function Cites(explicit) {
    this.explicit = (explicit || []).filter(function (r) { return r && (str(r.text) || str(r.key)); });
    this.lists = { ref: [], note: [] };
    this.map = {};
  }
  Cites.prototype.find = function (k) {
    k = str(k);
    for (var i = 0; i < this.explicit.length; i++) if (str(this.explicit[i].key) === k) return this.explicit[i];
    if (/^\d+$/.test(k) && this.explicit[+k - 1]) return this.explicit[+k - 1];
    return null;
  };
  Cites.prototype.cite = function (group, key, text) {
    group = group === 'note' ? 'note' : 'ref';
    var mk = key ? group + '::' + key : null, e;
    if (mk && this.map[mk]) { e = this.map[mk]; if (!str(e.text) && str(text)) e.text = text; }
    else {
      e = { key: key, text: text || '', n: this.lists[group].length + 1, group: group, uses: 0 };
      this.lists[group].push(e);
      if (mk) this.map[mk] = e;
    }
    e.uses++;
    var lab = group === 'note' ? letter(e.n) : e.n;
    return '<sup class="reference" id="cite_ref-' + group + '-' + e.n + '-' + e.uses + '"><a href="#cite_note-' + group + '-' + e.n + '">[' + lab + ']</a></sup>';
  };
  Cites.prototype.citeKey = function (k) {
    var ex = this.find(k);
    if (!ex) return '<sup class="reference ref-missing" title="' + esc(k) + '">[?]</sup>';
    var id = str(ex.key) || ('#' + this.explicit.indexOf(ex));
    return this.cite(ex.group, id, ex.text);
  };
  Cites.prototype.handle = function (m, selfName, name, body, tpl, arg) {
    if (tpl) return tpl.toLowerCase() === 'efn' ? this.cite('note', null, arg) : this.citeKey(arg);
    if (selfName !== undefined && selfName !== null) {
      var nm = str(selfName);
      if (this.map['ref::' + nm] || this.map['note::' + nm]) return this.cite(this.map['ref::' + nm] ? 'ref' : 'note', nm, '');
      if (this.find(nm)) return this.citeKey(nm);
      return this.cite('ref', nm, '');
    }
    var n2 = str(name);
    if (n2 && this.find(n2) && !str(body)) return this.citeKey(n2);
    return this.cite('ref', n2 || null, body);
  };
  /** Adds explicit footnotes that were never cited (so the footnotes bar always lists them). */
  Cites.prototype.finish = function (includeUncited) {
    var self = this;
    if (includeUncited) {
      this.explicit.forEach(function (ex, i) {
        var id = str(ex.key) || ('#' + i);
        var g = ex.group === 'note' ? 'note' : 'ref';
        if (!self.map[g + '::' + id]) {
          var e = { key: id, text: ex.text, n: self.lists[g].length + 1, group: g, uses: 0 };
          self.lists[g].push(e); self.map[g + '::' + id] = e;
        }
      });
    }
    return this.lists;
  };

  function withCtx(ctx, fn) {
    var prev = CTX; CTX = ctx;
    try { return fn(); } finally { CTX = prev; }
  }

  /** Lightweight wiki-style inline markup → HTML (input is escaped first). */
  function md(s) {
    s = str(s);
    if (!s) return '';
    var ph = [];
    s = s.replace(REF_RE, function (m, a, b, c, d, e) {
      ph.push(CTX ? CTX.handle(m, a, b, c, d, e) : '');
      return '\u0001' + (ph.length - 1) + '\u0002';
    });
    var t = esc(s);
    t = t.replace(/&lt;br\s*\/?&gt;/gi, '<br>');
    t = t.replace(/\n/g, '<br>');
    t = t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (m, a, b) {
      return '<a href="#" class="ib-wl" title="' + a.trim() + '">' + b + '</a>';
    });
    t = t.replace(/\[\[([^\]]+)\]\]/g, function (m, a) {
      return '<a href="#" class="ib-wl" title="' + a.trim() + '">' + a + '</a>';
    });
    t = t.replace(/\[(https?:\/\/[^\s\]]+)\s+([^\]]+)\]/g, function (m, u, x) {
      return '<a href="' + u + '" class="ib-ext" target="_blank" rel="noopener noreferrer">' + x + '</a>';
    });
    t = t.replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>');
    if (ph.length) t = t.replace(/\u0001(\d+)\u0002/g, function (m, i) { return ph[+i]; });
    return t;
  }

  /** Markup without citations (used for reference texts themselves). */
  function mdPlain(s) { return withCtx(null, function () { return md(s); }); }

  /** Strip markup for plain-text uses (file names, article title). */
  function plain(s) {
    return str(s).replace(REF_RE, '')
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/\[(https?:\/\/[^\s\]]+)\s+([^\]]+)\]/g, '$2')
      .replace(/'''|''/g, '')
      .replace(/<br\s*\/?>/gi, ' ');
  }

  function listHtml(arr) {
    var a = clean(arr);
    if (!a.length) return '';
    if (a.length === 1) return md(a[0]);
    return '<div class="plainlist"><ul>' + a.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul></div>';
  }

  function parseISO(s) {
    var m = /^\s*(\d{1,4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?\s*$/.exec(s || '');
    if (!m) return null;
    var p = { y: +m[1], m: m[2] ? +m[2] : 0, d: m[3] ? +m[3] : 0 };
    if (p.m > 12 || p.d > 31) return null;
    return p;
  }

  function fmtDate(p, L, fmt) { return I18N[L].date(p, fmt); }

  function ageYears(p, now) {
    var a = now.getFullYear() - p.y;
    var nm = now.getMonth() + 1, nd = now.getDate();
    if (p.m && (nm < p.m || (nm === p.m && p.d && nd < p.d))) a--;
    return a;
  }

  function dateHtml(o, L, look) {
    if (!o) return '';
    var p = parseISO(o.date), out = '';
    if (p) {
      out = esc(fmtDate(p, L, look.dateFormat)).replace(/ (\d{4})$/, '&nbsp;$1');
      var ag = ageYears(p, new Date());
      if (o.age && ag >= 0) out += '<span class="ib-age">' + I18N[L].age(ag) + '</span>';
    } else {
      out = md(o.date);
    }
    if (str(o.place)) out += (out ? (I18N[L].inWord ? ' ' + I18N[L].inWord + ' ' : ', ') : '') + md(o.place);
    return out;
  }

  var TREND_SVG = {
    increase: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11"><polygon points="5.5,1.5 10.5,10 0.5,10" fill="#14a01e"/></svg>',
    decrease: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11"><polygon points="0.5,1 10.5,1 5.5,9.5" fill="#dd1c1c"/></svg>',
    steady: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11"><rect x="1" y="3.5" width="9" height="4" fill="#3c78d8"/></svg>'
  };
  var TREND_ALT = { increase: '▲', decrease: '▼', steady: '■' };

  function trendImg(t) {
    if (!TREND_SVG[t]) return '';
    return '<img class="ib-trend" alt="' + TREND_ALT[t] + '" width="11" height="11" src="data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(TREND_SVG[t]) + '"> ';
  }

  function yearSuffix(y) { return str(y) ? ' (' + esc(str(y)) + ')' : ''; }

  function moneyHtml(o) {
    if (!o || !str(o.value)) return '';
    return trendImg(o.trend) + md(o.value) + yearSuffix(o.year);
  }

  function countHtml(o) {
    if (!o || !str(o.value)) return '';
    return md(o.value) + yearSuffix(o.year);
  }

  function peopleArr(arr) {
    return (arr || []).filter(function (p) { return str(p.name); })
      .map(function (p) { return str(p.name) + (str(p.role) ? ' (' + str(p.role) + ')' : ''); });
  }

  function urlParts(u) {
    u = str(u);
    if (!u) return null;
    var href = /^[a-z][a-z0-9+.-]*:\/\//i.test(u) ? u : 'https://' + u;
    if (!/^https?:\/\//i.test(href)) return null;
    var text = href.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
    return { href: href, text: text };
  }

  function typeInfo(s, L) {
    if (s.type === 'custom') return { text: str(s.typeCustom), target: '' };
    var t = I18N[L].types[s.type];
    return t ? { text: t[0], target: t[1] } : { text: '', target: '' };
  }

  /* ------------------------------------------------------------------ */
  /* Row registry (order follows the classic company infobox)            */
  /* ------------------------------------------------------------------ */
  var ROWS = [
    { key: 'formerName', count: function (s) { return clean(s.formerName).length; }, html: function (s) { return listHtml(s.formerName); } },
    { key: 'tradeName', html: function (s) { return md(s.tradeName); } },
    { key: 'type', html: function (s, L) {
        var t = typeInfo(s, L);
        if (!t.text) return '';
        if (s.type !== 'custom' && s.typeLinked && t.target) return '<a href="#" class="ib-wl" title="' + esc(t.target) + '">' + esc(t.text) + '</a>';
        return s.type === 'custom' ? md(t.text) : esc(t.text);
      } },
    { key: 'tradedAs', html: function (s) { return listHtml(s.tradedAs); } },
    { key: 'isin', html: function (s) { return md(s.isin); } },
    { key: 'industry', html: function (s) { return listHtml(s.industry); } },
    { key: 'predecessor', count: function (s) { return str(s.predecessor).split(/<br\s*\/?>|\n/i).filter(Boolean).length; }, html: function (s) { return md(s.predecessor); } },
    { key: 'founded', html: function (s, L, look) { return dateHtml(s.founded, L, look); } },
    { key: 'founders', count: function (s) { return clean(s.founders).length; }, html: function (s) { return listHtml(s.founders); } },
    { key: 'defunct', html: function (s, L, look) { return dateHtml(s.defunct, L, look); } },
    { key: 'fate', html: function (s) { return md(s.fate); } },
    { key: 'successor', count: function (s) { return str(s.successor).split(/<br\s*\/?>|\n/i).filter(Boolean).length; }, html: function (s) { return md(s.successor); } },
    { key: 'hq', html: function (s) { return [s.hqCity, s.hqCountry].filter(function (x) { return str(x); }).map(md).join(', '); } },
    { key: 'numLocations', html: function (s) { return countHtml(s.numLocations); } },
    { key: 'areaServed', html: function (s) { return listHtml(s.areaServed); } },
    { key: 'keyPeople', html: function (s) { return listHtml(peopleArr(s.keyPeople)); } },
    { key: 'products', html: function (s) { return listHtml(s.products); } },
    { key: 'brands', html: function (s) { return listHtml(s.brands); } },
    { key: 'production', html: function (s) { return md(s.production); } },
    { key: 'services', html: function (s) { return listHtml(s.services); } },
    { key: 'revenue', html: function (s) { return moneyHtml(s.revenue); } },
    { key: 'operatingIncome', html: function (s) { return moneyHtml(s.operatingIncome); } },
    { key: 'ebitda', html: function (s) { return moneyHtml(s.ebitda); } },
    { key: 'netIncome', html: function (s) { return moneyHtml(s.netIncome); } },
    { key: 'marketCap', html: function (s) { return moneyHtml(s.marketCap); } },
    { key: 'netWorth', html: function (s) { return moneyHtml(s.netWorth); } },
    { key: 'aum', html: function (s) { return moneyHtml(s.aum); } },
    { key: 'assets', html: function (s) { return moneyHtml(s.assets); } },
    { key: 'equity', html: function (s) { return moneyHtml(s.equity); } },
    { key: 'owner', count: function (s) { return clean(s.owner).length; }, html: function (s) { return listHtml(s.owner); } },
    { key: 'members', html: function (s) { return md(s.members); } },
    { key: 'employees', html: function (s) { return countHtml(s.employees); } },
    { key: 'parent', html: function (s) { return md(s.parent); } },
    { key: 'divisions', count: function (s) { return clean(s.divisions).length; }, html: function (s) { return listHtml(s.divisions); } },
    { key: 'subsidiaries', count: function (s) { return clean(s.subsidiaries).length; }, html: function (s) { return listHtml(s.subsidiaries); } },
    { key: 'slogan', html: function (s) { return str(s.slogan) ? '<i>' + md(s.slogan) + '</i>' : ''; } },
    { key: 'website', html: function (s) {
        var u = urlParts(s.website);
        return u ? '<span class="url"><a href="' + esc(u.href) + '" class="ib-ext" target="_blank" rel="noopener noreferrer">' + esc(u.text) + '</a></span>' : '';
      } },
    { key: 'footnotes', html: function (s) { return md(s.footnotes); } }
  ];

  function labelText(s, key, count) {
    var o = str(s.labels && s.labels[key]);
    if (o) return o;
    var d = I18N[s.look.boxLang].box[key];
    if (Array.isArray(d)) return count > 1 ? d[1] : d[0];
    return d || key;
  }

  function defaultLabel(L, key) {
    var d = I18N[L].box[key];
    return Array.isArray(d) ? d[0] + ' / ' + d[1] : d;
  }

  /* ------------------------------------------------------------------ */
  /* HTML rendering                                                      */
  /* ------------------------------------------------------------------ */
  function customValueHtml(v) {
    var lines = str(v).split('\n').map(str).filter(Boolean);
    return lines.length > 1 ? listHtml(lines) : md(v);
  }

  function customRowsHtml(s, slot) {
    return (s.custom || []).filter(function (c) { return (c.after || 'end') === slot; }).map(function (c) {
      if (c.kind === 'header') {
        if (!str(c.label)) return '';
        var hs = s.look.headerBg ? ' style="background-color:' + esc(s.look.headerBg) + '"' : '';
        return '<tr><th colspan="2" class="ib-header"' + hs + '>' + md(c.label) + '</th></tr>';
      }
      if (c.kind === 'full') {
        return str(c.value) ? '<tr><td colspan="2" class="ib-full">' + customValueHtml(c.value) + '</td></tr>' : '';
      }
      if (!str(c.value) && !str(c.label)) return '';
      if (!str(c.label)) return '<tr><td colspan="2" class="ib-full">' + customValueHtml(c.value) + '</td></tr>';
      return '<tr><th scope="row" class="ib-label">' + md(c.label) + '</th><td class="ib-data">' + customValueHtml(c.value) + '</td></tr>';
    }).join('');
  }

  function imageHtml(img, caption) {
    if (!img || !str(img.src)) return '';
    var w = Math.max(20, Math.min(600, +img.width || 220));
    return '<tr><td colspan="2" class="ib-image"><span class="ib-imgwrap"><img src="' + esc(img.src) + '" alt="' + esc(img.alt) +
      '" style="width:' + w + 'px" crossorigin="anonymous" referrerpolicy="no-referrer"></span>' +
      (str(caption) ? '<div class="ib-caption">' + md(caption) + '</div>' : '') + '</td></tr>';
  }

  function render(s) {
    if (!CTX) return withCtx(new Cites(s.page && s.page.refs), function () { return render(s); });
    var L = s.look.boxLang in I18N ? s.look.boxLang : 'en';
    var look = s.look;
    var out = [];

    if (str(s.name)) {
      var ts = [];
      if (look.titleBg) ts.push('background-color:' + esc(look.titleBg));
      if (look.titleColor) ts.push('color:' + esc(look.titleColor));
      out.push('<tr><th colspan="2" class="ib-above fn org"' + (ts.length ? ' style="' + ts.join(';') + '"' : '') + '>' + md(s.name) + '</th></tr>');
    }
    if (str(s.nativeName) || str(s.romanizedName)) {
      out.push('<tr><td colspan="2" class="ib-subheader">' +
        (str(s.nativeName) ? '<div class="nickname"' + (str(s.nativeNameLang) ? ' lang="' + esc(s.nativeNameLang) + '"' : '') + '>' + md(s.nativeName) + '</div>' : '') +
        (str(s.romanizedName) ? '<div class="ib-roman"><i>' + md(s.romanizedName) + '</i></div>' : '') +
        '</td></tr>');
    }
    out.push(imageHtml(s.logo, s.logoCaption));
    out.push(imageHtml(s.image, s.imageCaption));
    out.push(customRowsHtml(s, 'top'));

    ROWS.forEach(function (r) {
      var v = (s.hidden && s.hidden[r.key]) ? '' : r.html(s, L, look);
      if (v) {
        var n = r.count ? r.count(s) : 1;
        out.push('<tr><th scope="row" class="ib-label">' + esc(labelText(s, r.key, n)) + '</th><td class="ib-data">' + v + '</td></tr>');
      }
      out.push(customRowsHtml(s, r.key));
    });
    out.push(customRowsHtml(s, 'end'));

    var body = out.join('');
    if (!body) body = '<tr><td colspan="2" class="ib-empty">&nbsp;</td></tr>';
    var w = Math.max(12, Math.min(60, +look.width || 22));
    var fs = Math.max(60, Math.min(130, +look.fontScale || 88));
    return '<table class="ib vcard ib-float-' + esc(look.float || 'right') + '" lang="' + L + '" style="width:' + w + 'em;font-size:' + fs + '%"><tbody>' + body + '</tbody></table>';
  }

  /* ------------------------------------------------------------------ */
  /* Wikitext                                                            */
  /* ------------------------------------------------------------------ */
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function wtList(arr) {
    var a = clean(arr);
    if (!a.length) return '';
    if (a.length === 1) return a[0];
    return '{{Plainlist|\n' + a.map(function (x) { return '* ' + x; }).join('\n') + '\n}}';
  }

  function wtDate(o, L, look, isEnd) {
    if (!o) return '';
    var p = parseISO(o.date), v = '';
    if (p) {
      var parts = [p.y];
      if (p.m) parts.push(pad2(p.m));
      if (p.m && p.d) parts.push(pad2(p.d));
      var df = (L === 'en' && look.dateFormat === 'dmy') ? '|df=yes' : '';
      v = '{{' + (isEnd ? 'End' : 'Start') + ' date' + (o.age ? ' and age' : '') + '|' + parts.join('|') + df + '}}';
    } else {
      v = str(o.date);
    }
    if (str(o.place)) v += (v ? (I18N[L].inWord ? ' ' + I18N[L].inWord + ' ' : ', ') : '') + str(o.place);
    return v;
  }

  function wtMoney(o) {
    if (!o || !str(o.value)) return '';
    var t = { increase: '{{increase}} ', decrease: '{{decrease}} ', steady: '{{steady}} ' }[o.trend] || '';
    return t + str(o.value);
  }

  function wtImage(img) {
    return img && str(img.file) ? str(img.file).replace(/^(File|Arquivo|Ficheiro|Imagem|Image):/i, '') : '';
  }

  function wtUrl(u) {
    var p = urlParts(u);
    return p ? '{{URL|' + p.href.replace(/^https:\/\//i, '') + '}}' : '';
  }

  function wtType(s, L) {
    var t = typeInfo(s, L);
    if (!t.text) return '';
    if (s.type === 'custom' || !s.typeLinked || !t.target) return t.text;
    return t.target === t.text ? '[[' + t.text + ']]' : '[[' + t.target + '|' + t.text + ']]';
  }

  function block(name, params) {
    var rows = params.filter(function (p) { return str(p[1]); });
    var w = rows.reduce(function (m, p) { return Math.max(m, p[0].length); }, 0);
    return '{{' + name + '\n' + rows.map(function (p) {
      var k = p[0]; while (k.length < w) k += ' ';
      return '| ' + k + ' = ' + p[1];
    }).join('\n') + '\n}}';
  }

  function wikitextCompany(s) {
    var L = s.look.boxLang, look = s.look;
    var p = [
      ['name', str(s.name)],
      ['logo', wtImage(s.logo)],
      ['logo_size', wtImage(s.logo) && s.logo.width ? s.logo.width + 'px' : ''],
      ['logo_alt', wtImage(s.logo) ? str(s.logo.alt) : ''],
      ['logo_caption', str(s.logoCaption)],
      ['image', wtImage(s.image)],
      ['image_size', wtImage(s.image) && s.image.width ? s.image.width + 'px' : ''],
      ['image_alt', wtImage(s.image) ? str(s.image.alt) : ''],
      ['image_caption', str(s.imageCaption)],
      ['native_name', str(s.nativeName)],
      ['native_name_lang', str(s.nativeNameLang)],
      ['romanized_name', str(s.romanizedName)],
      ['former_name', wtList(s.formerName)],
      ['trade_name', str(s.tradeName)],
      ['type', wtType(s, L)],
      ['traded_as', wtList(s.tradedAs)],
      ['ISIN', str(s.isin)],
      ['industry', wtList(s.industry)],
      ['predecessor', str(s.predecessor)],
      ['founded', wtDate(s.founded, L, look, false)],
      ['founders', wtList(s.founders)],
      ['defunct', wtDate(s.defunct, L, look, true)],
      ['fate', str(s.fate)],
      ['successor', str(s.successor)],
      ['hq_location_city', str(s.hqCity)],
      ['hq_location_country', str(s.hqCountry)],
      ['num_locations', str(s.numLocations.value)],
      ['num_locations_year', str(s.numLocations.value) ? str(s.numLocations.year) : ''],
      ['area_served', wtList(s.areaServed)],
      ['key_people', wtList(peopleArr(s.keyPeople))],
      ['products', wtList(s.products)],
      ['brands', wtList(s.brands)],
      ['production', str(s.production)],
      ['services', wtList(s.services)],
      ['revenue', wtMoney(s.revenue)],
      ['revenue_year', str(s.revenue.value) ? str(s.revenue.year) : ''],
      ['operating_income', wtMoney(s.operatingIncome)],
      ['income_year', str(s.operatingIncome.value) ? str(s.operatingIncome.year) : ''],
      ['net_income', wtMoney(s.netIncome)],
      ['net_income_year', str(s.netIncome.value) ? str(s.netIncome.year) : ''],
      ['aum', wtMoney(s.aum)],
      ['assets', wtMoney(s.assets)],
      ['assets_year', str(s.assets.value) ? str(s.assets.year) : ''],
      ['equity', wtMoney(s.equity)],
      ['equity_year', str(s.equity.value) ? str(s.equity.year) : ''],
      ['owner', wtList(s.owner)],
      ['members', str(s.members)],
      ['num_employees', str(s.employees.value)],
      ['num_employees_year', str(s.employees.value) ? str(s.employees.year) : ''],
      ['parent', str(s.parent)],
      ['divisions', wtList(s.divisions)],
      ['subsid', wtList(s.subsidiaries)],
      ['website', wtUrl(s.website)],
      ['footnotes', str(s.footnotes)]
    ];
    var HID = { formerName: ['former_name'], tradeName: ['trade_name'], type: ['type'], tradedAs: ['traded_as'], isin: ['ISIN'], industry: ['industry'],
      predecessor: ['predecessor'], founded: ['founded'], founders: ['founders'], defunct: ['defunct'], fate: ['fate'], successor: ['successor'],
      hq: ['hq_location_city', 'hq_location_country'], numLocations: ['num_locations', 'num_locations_year'], areaServed: ['area_served'],
      keyPeople: ['key_people'], products: ['products'], brands: ['brands'], production: ['production'], services: ['services'],
      revenue: ['revenue', 'revenue_year'], operatingIncome: ['operating_income', 'income_year'], netIncome: ['net_income', 'net_income_year'],
      aum: ['aum'], assets: ['assets', 'assets_year'], equity: ['equity', 'equity_year'], owner: ['owner'], members: ['members'],
      employees: ['num_employees', 'num_employees_year'], parent: ['parent'], divisions: ['divisions'], subsidiaries: ['subsid'],
      website: ['website'], footnotes: ['footnotes'] };
    Object.keys(s.hidden || {}).forEach(function (k) {
      if (s.hidden[k] && HID[k]) p = p.filter(function (x) { return HID[k].indexOf(x[0]) < 0; });
    });
    if (s.aum && str(s.aum.value) && str(s.aum.year) && !(s.hidden && s.hidden.aum)) p.splice(p.findIndex(function (x) { return x[0] === 'aum'; }) + 1, 0, ['aum_year', str(s.aum.year)]);
    var out = block('Infobox company', p);

    var extras = (s.custom || []).filter(function (c) { return str(c.label) || str(c.value); }).slice();
    ['ebitda', 'marketCap', 'netWorth'].forEach(function (k) {
      if (str(s[k].value)) extras.unshift({ kind: 'row', label: labelText(s, k, 1), value: wtMoney(s[k]) + (str(s[k].year) ? ' (' + str(s[k].year) + ')' : '') });
    });
    if (str(s.slogan)) extras.unshift({ kind: 'row', label: labelText(s, 'slogan', 1), value: str(s.slogan) });
    var overrides = Object.keys(s.labels || {}).filter(function (k) { return str(s.labels[k]); });
    if (extras.length || overrides.length) {
      var note = '';
      if (extras.length) {
        note += 'Fields not supported by {{Infobox company}} (use the generic {{Infobox}} export):\n';
        note += extras.map(function (c) { return '  ' + (c.kind === 'header' ? '== ' + str(c.label) + ' ==' : (str(c.label) ? str(c.label) + ': ' : '') + str(c.value).replace(/\n/g, '; ')); }).join('\n') + '\n';
      }
      if (overrides.length) note += '  Custom labels also require the generic template.\n';
      out += '\n<!-- ' + note.replace(/--/g, '- -') + '-->';
    }
    return out;
  }

  function wikitextGeneric(s) {
    var L = s.look.boxLang, look = s.look;
    var p = [];
    var w = Math.max(12, Math.min(60, +look.width || 22));
    p.push(['bodyclass', 'vcard']);
    if (w !== 22) p.push(['bodystyle', 'width:' + w + 'em']);
    p.push(['above', str(s.name)]);
    var st = [];
    if (look.titleBg) st.push('background-color:' + look.titleBg);
    if (look.titleColor) st.push('color:' + look.titleColor);
    if (st.length) p.push(['abovestyle', st.join(';')]);
    p.push(['aboveclass', 'fn org']);
    var sub = [];
    if (str(s.nativeName)) sub.push(str(s.nativeNameLang) ? '{{lang|' + str(s.nativeNameLang) + '|' + str(s.nativeName) + '}}' : str(s.nativeName));
    if (str(s.romanizedName)) sub.push("''" + str(s.romanizedName) + "''");
    p.push(['subheader', sub.join('<br>')]);
    function img(i) {
      var f = wtImage(i);
      return f ? '[[File:' + f + '|frameless|' + (i.width || 220) + 'px' + (str(i.alt) ? '|alt=' + str(i.alt) : '') + ']]' : '';
    }
    p.push(['image', img(s.logo)], ['caption', wtImage(s.logo) ? str(s.logoCaption) : '']);
    p.push(['image2', img(s.image)], ['caption2', wtImage(s.image) ? str(s.imageCaption) : '']);
    if (look.headerBg && (s.custom || []).some(function (c) { return c.kind === 'header'; })) p.push(['headerstyle', 'background-color:' + look.headerBg]);

    var n = 0;
    var data = {
      formerName: wtList(s.formerName), tradeName: str(s.tradeName), type: wtType(s, L), tradedAs: wtList(s.tradedAs),
      isin: str(s.isin), industry: wtList(s.industry), predecessor: str(s.predecessor), founded: wtDate(s.founded, L, look, false),
      founders: wtList(s.founders), defunct: wtDate(s.defunct, L, look, true), fate: str(s.fate), successor: str(s.successor),
      hq: [str(s.hqCity), str(s.hqCountry)].filter(Boolean).join(', '),
      numLocations: str(s.numLocations.value) ? str(s.numLocations.value) + (str(s.numLocations.year) ? ' (' + str(s.numLocations.year) + ')' : '') : '',
      areaServed: wtList(s.areaServed), keyPeople: wtList(peopleArr(s.keyPeople)), products: wtList(s.products),
      brands: wtList(s.brands), production: str(s.production), services: wtList(s.services),
      owner: wtList(s.owner), members: str(s.members),
      employees: str(s.employees.value) ? str(s.employees.value) + (str(s.employees.year) ? ' (' + str(s.employees.year) + ')' : '') : '',
      parent: str(s.parent), divisions: wtList(s.divisions), subsidiaries: wtList(s.subsidiaries),
      website: wtUrl(s.website), footnotes: str(s.footnotes)
    };
    data.slogan = str(s.slogan) ? "''" + str(s.slogan) + "''" : '';
    ['revenue', 'operatingIncome', 'ebitda', 'netIncome', 'marketCap', 'netWorth', 'aum', 'assets', 'equity'].forEach(function (k) {
      data[k] = str(s[k].value) ? wtMoney(s[k]) + (str(s[k].year) ? ' (' + str(s[k].year) + ')' : '') : '';
    });

    function custom(slot) {
      (s.custom || []).filter(function (c) { return (c.after || 'end') === slot; }).forEach(function (c) {
        var val = str(c.value).split('\n').map(str).filter(Boolean);
        var v = val.length > 1 ? wtList(val) : (val[0] || '');
        if (c.kind === 'header') { if (str(c.label)) { n++; p.push(['header' + n, str(c.label)]); } return; }
        if (c.kind === 'full' || !str(c.label)) { if (v) { n++; p.push(['data' + n, v]); } return; }
        if (!v) return;
        n++; p.push(['label' + n, str(c.label)], ['data' + n, v]);
      });
    }
    custom('top');
    ROWS.forEach(function (r) {
      var v = (s.hidden && s.hidden[r.key]) ? '' : data[r.key];
      if (v) { n++; p.push(['label' + n, labelText(s, r.key, r.count ? r.count(s) : 1)], ['data' + n, v]); }
      custom(r.key);
    });
    custom('end');
    return block('Infobox', p);
  }

  window.WCE = {
    blank: blank,
    normalize: normalize,
    render: render,
    wikitext: function (s, flavor) { return flavor === 'generic' ? wikitextGeneric(s) : wikitextCompany(s); },
    rowKeys: ROWS.map(function (r) { return r.key; }),
    defaultLabel: defaultLabel,
    md: md,
    mdPlain: mdPlain,
    plain: plain,
    esc: esc,
    str: str,
    clean: clean,
    parseISO: parseISO,
    fmtDate: fmtDate,
    urlParts: urlParts,
    wtList: wtList,
    wtMoney: wtMoney,
    peopleArr: peopleArr,
    labelText: labelText,
    letter: letter,
    Cites: Cites,
    withCtx: withCtx,
    REF_RE: REF_RE,
    moneyKeys: ['revenue', 'operatingIncome', 'ebitda', 'netIncome', 'marketCap', 'netWorth', 'aum', 'assets', 'equity'],
    imageHtml: imageHtml,
    customValueHtml: customValueHtml,
    listHtml: listHtml
  };
})();
