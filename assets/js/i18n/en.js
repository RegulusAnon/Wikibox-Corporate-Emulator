/*! Wikibox Corporate Emulator — English. Powered by Patheon Team */
(function () {
  'use strict';
  var I = window.WCE_I18N = window.WCE_I18N || {};
  var M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  I.en = {
    name: 'English',
    locale: 'en-US',
    conj: 'and',
    inWord: 'in',
    date: function (p, fmt) {
      if (p.d) return fmt === 'dmy' ? p.d + ' ' + M[p.m - 1] + ' ' + p.y : M[p.m - 1] + ' ' + p.d + ', ' + p.y;
      if (p.m) return M[p.m - 1] + ' ' + p.y;
      return String(p.y);
    },
    age: function (a) { return a < 1 ? '; less than a year ago' : '; ' + a + '&nbsp;year' + (a === 1 ? '' : 's') + ' ago'; },

    box: {
      formerName: 'Formerly', tradeName: 'Trade name', type: 'Company type', tradedAs: 'Traded as', isin: 'ISIN',
      industry: 'Industry', predecessor: ['Predecessor', 'Predecessors'], founded: 'Founded', founders: ['Founder', 'Founders'],
      defunct: 'Defunct', fate: 'Fate', successor: ['Successor', 'Successors'], hq: 'Headquarters',
      numLocations: 'Number of locations', areaServed: 'Area served', keyPeople: 'Key people', products: 'Products',
      brands: 'Brands', production: 'Production output', services: 'Services', revenue: 'Revenue',
      operatingIncome: 'Operating income', ebitda: 'EBITDA', netIncome: 'Net income', marketCap: 'Market cap',
      netWorth: 'Net worth', aum: 'AUM', assets: 'Total assets', equity: 'Total equity', owner: ['Owner', 'Owners'],
      members: 'Members', employees: 'Number of employees', parent: 'Parent', divisions: ['Division', 'Divisions'],
      subsidiaries: ['Subsidiary', 'Subsidiaries'], slogan: 'Slogan', website: 'Website', footnotes: 'Footnotes / references'
    },
    types: {
      public: ['Public', 'Public company'], private: ['Private', 'Privately held company'],
      holding: ['Holding company', 'Holding company'], subsidiary: ['Subsidiary', 'Subsidiary'],
      conglomerate: ['Conglomerate', 'Conglomerate (company)'], startup: ['Startup', 'Startup company'],
      stateOwned: ['State-owned enterprise', 'State-owned enterprise'], mixed: ['Mixed-ownership', 'Mixed economy'],
      cooperative: ['Cooperative', 'Cooperative'], jointVenture: ['Joint venture', 'Joint venture'],
      partnership: ['Partnership', 'Partnership'], division: ['Division', 'Division (business)'],
      nonprofit: ['Nonprofit organization', 'Nonprofit organization'], ngo: ['Non-governmental organization', 'Non-governmental organization'],
      custom: ['Custom…', '']
    },

    page: {
      site: 'Corpopedia', tagline: 'The Free Corporate Encyclopedia',
      from: 'From {site}, the free encyclopedia', contents: 'Contents', top: '(Top)',
      article: 'Article', talk: 'Talk', read: 'Read', edit: 'Edit', history: 'View history', search: 'Search {site}',
      lastEdited: 'This page was last edited on {date}.',
      footer: 'Text is available under a free license; additional terms may apply. This is a simulated page created with Wikibox Corporate Emulator.',
      categories: 'Categories', notes: 'Notes', refs: 'References', missingRef: 'missing reference'
    },

    gen: {
      sec: { history: 'History', operations: 'Operations', leadership: 'Leadership', finances: 'Finances', structure: 'Corporate structure' },
      lead: function (o) {
        var s = "'''" + o.name + "'''" + (o.trade && o.trade !== o.name ? " (also known as '''" + o.trade + "''')" : '') + ' is ' +
          'a company' + (o.industry ? ' operating in ' + o.industry : '') +
          (o.hq ? (o.industry ? ',' : '') + ' headquartered in ' + o.hq : '') + '.';
        if (o.when || o.founders) s += ' It was founded' + (o.when ? (o.whenHasDay ? ' on ' : ' in ') + o.when : '') + (o.founders ? ' by ' + o.founders : '') + '.';
        if (o.employees) s += ' As of ' + (o.employeesYear || 'today') + ', it had ' + o.employees + ' employees.';
        return s;
      },
      history: function (o) {
        var s = 'The company was established' + (o.when ? (o.whenHasDay ? ' on ' : ' in ') + o.when : '') + (o.place ? ' in ' + o.place : '') + (o.founders ? ' by ' + o.founders : '') + '.';
        if (o.formerNames) s += ' Over its history it has also operated as ' + o.formerNames + '.';
        if (o.predecessor) s += ' Its predecessor was ' + o.predecessor + '.';
        if (o.defunct) s += ' The company ceased operations in ' + o.defunct + (o.fate ? ' (' + o.fate + ')' : '') + '.';
        if (o.successor) s += ' It was succeeded by ' + o.successor + '.';
        return s;
      },
      operations: function (o) {
        var p = [];
        if (o.products) p.push('Its main products include ' + o.products + '.');
        if (o.services) p.push('It also provides services such as ' + o.services + '.');
        if (o.brands) p.push('Its brands include ' + o.brands + '.');
        if (o.area) p.push('Area served: ' + o.area + '.');
        return p.join(' ');
      },
      leadership: 'The company is led by:',
      finances: function (o) {
        var s = '';
        if (o.revenue) s += 'In ' + (o.revenueYear || 'its latest fiscal year') + ', the company reported revenue of ' + o.revenue + (o.netIncome ? ' and net income of ' + o.netIncome : '') + '.';
        if (o.marketCap) s += ' Its market capitalization was ' + o.marketCap + '.';
        if (o.netWorth) s += ' Its net worth was estimated at ' + o.netWorth + '.';
        return s.trim();
      },
      structure: function (o) {
        var s = '';
        if (o.parent) s += 'The company is a subsidiary of ' + o.parent + '. ';
        if (o.owner) s += 'Its owners include ' + o.owner + '. ';
        if (o.hasSubs) s += 'Its main subsidiaries and divisions include:';
        return s.trim();
      },
      tableCaption: 'Key financial figures', colIndicator: 'Indicator', colValue: 'Value', colYear: 'Year',
      refAnnual: function (name, year) { return "''" + name + ' Annual Report' + (year ? ' ' + year : '') + "''. " + name + '.'; },
      catFounded: function (y) { return 'Companies established in ' + y; },
      navGroups: { subsidiaries: 'Subsidiaries', divisions: 'Divisions', brands: 'Brands', products: 'Products' }
    },

    ui: {
      appName: 'Wikibox Corporate Emulator',
      tagline: 'Visual editor for company infoboxes and wiki-style pages',
      examples: 'Examples', exampleLoad: 'Load example…',
      exGroups: { own: 'Original examples (fictional)', fan: 'Franchise-inspired (fan-made)' },
      newBlank: 'New', saveLoad: 'Save / Load', editor: 'Editor',
      editorTabs: { company: 'Company', page: 'Page', boxes: 'Boxes', notes: 'Footnotes', look: 'Style' },
      tabPreview: 'Preview', tabWikitext: 'Wikitext', tabJson: 'JSON',
      theme: 'Theme', themeLight: 'Light', themeDark: 'Dark',
      viewBox: 'Infobox', viewPage: 'Full page', zoom: 'Zoom',
      exportPng: 'PNG', exportHtml: 'HTML', scale: 'Scale',
      sections: {
        identity: 'Identity', media: 'Logo & image', classification: 'Classification', history: 'History',
        location: 'Headquarters & reach', people: 'Key people', offer: 'Products, services & brands',
        finance: 'Financials', structure: 'Structure, ownership & staff', web: 'Website, slogan & notes',
        custom: 'Custom infobox fields', labels: 'Labels & visibility', appearance: 'Infobox appearance',
        pageSite: 'Site & header', pageArticle: 'Title & introduction', pageSections: 'Sections', pageFooter: 'Categories & footer',
        boxes: 'Additional boxes', notes: 'Notes & references'
      },
      f: {
        name: 'Official name', nativeName: 'Native name', nativeNameLang: 'Language code', romanizedName: 'Romanized name',
        formerName: 'Former name(s)', tradeName: 'Trade name', logo: 'Logo', logoCaption: 'Logo caption',
        image: 'Secondary image (e.g. headquarters)', imageCaption: 'Image caption', type: 'Company type',
        typeCustom: 'Custom type', typeLinked: 'Show type as a link', tradedAs: 'Traded as (exchanges / tickers)',
        isin: 'ISIN', industry: 'Industry / sector', predecessor: 'Predecessor', founded: 'Founded', founders: 'Founders',
        defunct: 'Defunct (if closed)', fate: 'Fate', successor: 'Successor', hqCity: 'Headquarters city',
        hqCountry: 'Headquarters country', numLocations: 'Number of locations', areaServed: 'Area(s) served',
        keyPeople: 'Key people', products: 'Products', brands: 'Brands', production: 'Production output', services: 'Services',
        revenue: 'Revenue', operatingIncome: 'Operating income', ebitda: 'EBITDA', netIncome: 'Net income',
        marketCap: 'Market capitalization', netWorth: 'Net worth / valuation', aum: 'Assets under management (AUM)',
        assets: 'Total assets', equity: 'Total equity', owner: 'Owner(s) / shareholders', members: 'Members',
        employees: 'Number of employees', parent: 'Parent company', divisions: 'Divisions',
        subsidiaries: 'Subsidiaries / group companies', slogan: 'Slogan / motto', website: 'Official website', footnotes: 'Infobox footnotes'
      },
      ph: { name: 'e.g. Pantheon Industries Corp', nativeNameLang: 'ja, zh, ru…', list: 'New item', city: '[[New York City]]', country: 'U.S.', website: 'https://example.com', money: 'US$1.2 billion', number: '12,500' },
      date: 'Date', dateHint: 'YYYY, YYYY-MM or YYYY-MM-DD (formatted automatically) or free text.',
      place: 'Place', showAge: 'Show elapsed time', value: 'Value', year: 'Year', trend: 'Trend',
      trends: { none: 'None', increase: '▲ Increase', decrease: '▼ Decrease', steady: '■ Steady' },
      personName: 'Name', personRole: 'Role',
      imgUrl: 'Image URL', imgUpload: 'Upload file', imgRemove: 'Remove', imgWidth: 'Width (px)', imgAlt: 'Alt text',
      imgFile: 'File name (wikitext)', imgNone: 'No image',
      add: 'Add', addPerson: 'Add person', addRow: 'Row', addHeader: 'Header', addFull: 'Free text',
      moveUp: 'Move up', moveDown: 'Move down', remove: 'Remove', hide: 'Hide',
      kinds: { row: 'Label + value', header: 'Section header', full: 'Full-width text' },
      customLabel: 'Label', customValue: 'Value (each line becomes a list item)', customAfter: 'Position',
      posTop: 'Right after the images', posAfter: 'After: ', posEnd: 'At the end of the box',
      customEmpty: 'No custom fields yet. Use the buttons below to add rows, section headers or free text.',
      labelsHint: 'Leave blank to use the default label. Tick "Hide" to remove a row from the box without deleting its data.',
      resetLabels: 'Restore default labels',
      boxLang: 'Box & page language', width: 'Width (em)', fontScale: 'Font size (%)', float: 'Alignment',
      floats: { right: 'Right', left: 'Left', none: 'Centered' },
      titleBg: 'Title background', titleColor: 'Title text color', headerBg: 'Section header background',
      dateFormat: 'Date format (English)', dmy: '1 April 2001', mdy: 'April 1, 2001', clear: 'Clear',
      markupHint: "Markup: [[Page]] or [[Page|text]], [https://site.com text], '''bold''', ''italic'', <br>. Footnotes: <ref>source</ref>, {{ref|key}} or {{efn|note}}.",
      pageHint: 'Separate paragraphs with a blank line. Lines starting with * or # become lists. Footnotes: <ref>source</ref>, <ref name="x"/>, {{ref|key}} (from the Footnotes tab) and {{efn|explanatory note}}.',
      page: {
        site: 'Site name', tagline: 'Site tagline', title: 'Article title', titleHint: 'Blank = company name',
        from: 'Origin line', fromHint: 'Use {site} for the site name. Blank = default.',
        hatnote: 'Hatnote (italic note above the text)', lead: 'Introduction (lead)',
        toc: 'Show table of contents', mainBox: 'Show the main infobox', secTitle: 'Section title', secBody: 'Section text',
        level: 'Level', level2: 'Section (==)', level3: 'Subsection (===)', addSection: 'Add section',
        sectionsEmpty: 'No sections yet.', categories: 'Categories', lastEdited: 'Last edited (free text, blank = today)',
        footer: 'Footer text', generate: 'Generate page from company data',
        confirmGenerate: 'Replace the page content (introduction, sections, generated boxes, categories and references) with text generated from the company data?'
      },
      boxes: {
        hint: 'Boxes appear in the chosen section. Notice boxes go at the top of the section, floating boxes beside the text, tables after the text and navigation boxes at the bottom of the article.',
        empty: 'No additional boxes yet.', add: 'Add box', where: 'Position', whereLead: 'Introduction',
        whereBottom: 'Bottom of the article',
        kinds: { infobox: 'Additional infobox', message: 'Notice box', quote: 'Pull quote', image: 'Captioned image', table: 'Table', navbox: 'Navigation box' },
        title: 'Title', align: 'Alignment', width: 'Width (em)', text: 'Text', author: 'Author / source', caption: 'Caption',
        style: 'Style', styles: { notice: 'Notice', content: 'Content', style: 'Style', delete: 'Deletion', move: 'Move', protection: 'Protection' },
        tableData: 'Data — one table row per line, columns separated by | (first line = header)',
        navGroups: 'Groups — one per line: Label: item 1; item 2; item 3',
        rows: 'Rows', image: 'Image'
      },
      notes: {
        hint: 'Every footnote listed here appears in the Notes/References sections at the end of the page. Cite it anywhere (text, infobox, boxes) with the code shown. You can also write <ref>text</ref> or {{efn|text}} directly in the text.',
        empty: 'No footnotes yet.', key: 'Key', group: 'Type', groups: { ref: 'Reference [1]', note: 'Note [a]' },
        text: 'Text', add: 'Add footnote', refsTitle: 'References section title', notesTitle: 'Notes section title',
        cols: 'Columns', showUncited: 'List footnotes that are not cited', use: 'Cite with:'
      },
      logo: {"open": "Create logo", "title": "Logo maker", "text": "Text", "emblem": "Symbol", "colors": "Colors", "layoutT": "Layout", "name": "Name", "tagline": "Tagline", "font": "Font", "bold": "Bold", "upper": "Uppercase", "spacing": "Letter spacing", "taglineSpacing": "Tagline spacing", "taglineSize": "Tagline size (%)", "glyph": "Symbol", "letters": "Monogram letters", "container": "Shape", "filled": "Filled", "outline": "Outline", "glyphScale": "Symbol size inside the shape (%)", "primary": "Main color", "secondary": "Symbol color", "nameColor": "Name color", "taglineColor": "Tagline color", "background": "Background", "transparent": "Transparent", "layouts": {"horizontal": "Side by side", "stacked": "Stacked", "emblem": "Symbol only", "text": "Text only"}, "random": "Surprise me", "apply": "Use this logo", "downloadSvg": "SVG", "downloadPng": "PNG", "cancel": "Cancel", "hint": "Create original marks only: do not copy logos, symbols or names of real brands.", "previewOn": "Preview on light and dark backgrounds", "applied": "Logo applied.", "edit": "Edit logo"},
      wtFlavor: 'Template', wtCompany: '{{Infobox company}}', wtGeneric: 'Generic {{Infobox}} (custom fields and labels)',
      wtArticle: 'Full article (page wikitext)',
      wtNote: 'Parameter names follow the English templates. Uploaded images are not part of wikitext: fill in the file name field instead.',
      copy: 'Copy', download: 'Download', copied: 'Copied to clipboard.',
      applyJson: 'Apply JSON', importJson: 'Import JSON…', exportJson: 'Export JSON',
      jsonInvalid: 'Invalid JSON.', jsonApplied: 'Configuration loaded.',
      saveTitle: 'Save & load', saveIntro: 'Configurations are stored only in this browser. To move them to another computer, use Export/Import JSON.',
      slotName: 'Configuration name', save: 'Save', saved: 'Configuration saved in the browser.', load: 'Load', del: 'Delete',
      noSlots: 'No saved configurations yet.', close: 'Close',
      confirmNew: 'Start from scratch? Unsaved changes will be lost.', confirmPreset: 'Load this example? Unsaved changes will be lost.',
      confirmDelete: 'Delete this item?', confirmOverwrite: 'A configuration with this name already exists. Replace it?',
      storageFull: 'Could not save: browser storage is full (large images take a lot of space). Use "Export JSON".',
      pngFail: 'Could not generate the PNG.', pngCors: 'Note: images from other sites without CORS permission may be missing from the PNG. Prefer uploading the file.',
      pngDone: 'PNG generated.', htmlDone: 'HTML page exported.', imgTooBig: 'Large image: it may not fit in the browser autosave.',
      autosave: 'Autosave on', footer: 'Powered by Patheon Team',
      disclaimer: 'Independent, unofficial project with no affiliation to any online encyclopedia or foundation.'
    }
  };
})();
