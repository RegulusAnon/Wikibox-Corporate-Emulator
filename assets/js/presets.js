/*!
 * Wikibox Corporate Emulator — example presets (all companies are fictional)
 * Powered by Patheon Team
 */
(function () {
  'use strict';

  function svg(s) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }

  var LOGO_PANTHEON = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 84" width="290" height="84">' +
    '<g fill="#1b2a4a"><polygon points="8,26 38,8 68,26"/><rect x="8" y="29" width="60" height="5"/>' +
    '<rect x="12" y="37" width="7" height="28"/><rect x="23" y="37" width="7" height="28"/>' +
    '<rect x="46" y="37" width="7" height="28"/><rect x="57" y="37" width="7" height="28"/>' +
    '<rect x="6" y="68" width="64" height="6"/></g>' +
    '<rect x="34.5" y="37" width="7" height="28" fill="#c8a24a"/>' +
    '<text x="82" y="50" font-family="Georgia, \'Times New Roman\', serif" font-size="30" font-weight="700" fill="#1b2a4a" letter-spacing="2">PANTHEON</text>' +
    '<text x="84" y="70" font-family="Arial, Helvetica, sans-serif" font-size="12.5" fill="#a8842e" letter-spacing="5">INDUSTRIES CORP</text>' +
    '</svg>');

  var HQ_PANTHEON = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">' +
    '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb6e6"/><stop offset="1" stop-color="#e7eef8"/></linearGradient>' +
    '<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d5a80"/><stop offset="1" stop-color="#5f7fa8"/></linearGradient></defs>' +
    '<rect width="400" height="260" fill="url(#s)"/>' +
    '<rect x="20" y="150" width="60" height="90" fill="#b7c3d3"/><rect x="300" y="130" width="80" height="110" fill="#b7c3d3"/>' +
    '<rect x="90" y="120" width="40" height="120" fill="#a6b4c7"/><rect x="265" y="160" width="40" height="80" fill="#a6b4c7"/>' +
    '<polygon points="150,240 150,60 200,30 250,60 250,240" fill="url(#g)"/>' +
    '<g fill="#cfe0f5" opacity=".55">' + (function () {
      var r = ''; for (var y = 70; y < 232; y += 14) for (var x = 160; x < 244; x += 14) r += '<rect x="' + x + '" y="' + y + '" width="8" height="8"/>'; return r;
    })() + '</g>' +
    '<rect x="135" y="236" width="130" height="6" fill="#c8a24a"/><rect x="0" y="240" width="400" height="20" fill="#6b7b8f"/>' +
    '</svg>');

  var LOGO_AURORA = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 84" width="280" height="84">' +
    '<defs><linearGradient id="a" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e85d1f"/><stop offset="1" stop-color="#f6b733"/></linearGradient></defs>' +
    '<path d="M10 62 A32 32 0 0 1 74 62 Z" fill="url(#a)"/>' +
    '<g stroke="#f08a24" stroke-width="4" stroke-linecap="round">' +
    '<line x1="42" y1="20" x2="42" y2="10"/><line x1="18" y1="30" x2="11" y2="23"/><line x1="66" y1="30" x2="73" y2="23"/></g>' +
    '<rect x="6" y="66" width="72" height="4" rx="2" fill="#2a2f45"/>' +
    '<text x="90" y="52" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#2a2f45" letter-spacing="3">AURORA</text>' +
    '<text x="92" y="70" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#e06a22" letter-spacing="6.4">HOLDINGS S.A.</text>' +
    '</svg>');

  var LOGO_NIMBUS = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 80" width="270" height="80">' +
    '<path d="M22 58 a14 14 0 0 1 2-28 a20 20 0 0 1 38-4 a15 15 0 0 1 8 32 Z" fill="#14b8a6"/>' +
    '<path d="M30 50 l10-10 l8 6 l12-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="84" y="52" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#0f2f3a">nimbus</text>' +
    '<text x="204" y="52" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="400" fill="#14b8a6">labs</text>' +
    '</svg>');


  /* Emblemas abstratos originais (NÃO são os logotipos oficiais das franquias) */
  var EMB_ARASAKA = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' +
    '<polygon points="60,6 107,33 107,87 60,114 13,87 13,33" fill="#0d0f14" stroke="#3a6fd8" stroke-width="4"/>' +
    '<g fill="#3a6fd8"><rect x="34" y="40" width="52" height="7"/><rect x="34" y="56" width="52" height="7"/><rect x="34" y="72" width="52" height="7"/></g>' +
    '<rect x="56" y="30" width="8" height="60" fill="#e8ecf5"/>' +
    '</svg>');

  var EMB_MILITECH = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' +
    '<path d="M60 6 L106 22 L106 58 C106 86 86 104 60 114 C34 104 14 86 14 58 L14 22 Z" fill="#2f3a24" stroke="#c9a227" stroke-width="4"/>' +
    '<g fill="none" stroke="#c9a227" stroke-width="8" stroke-linejoin="miter"><polyline points="34,52 60,38 86,52"/><polyline points="34,72 60,58 86,72"/><polyline points="34,92 60,78 86,92"/></g>' +
    '</svg>');

  var EMB_ATLAS = svg(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' +
    '<circle cx="60" cy="60" r="52" fill="#13202e" stroke="#9fb4c8" stroke-width="4"/>' +
    '<g fill="none" stroke="#9fb4c8" stroke-width="3"><ellipse cx="60" cy="60" rx="22" ry="52"/><line x1="8" y1="60" x2="112" y2="60"/>' +
    '<path d="M16 38 Q60 50 104 38"/><path d="M16 82 Q60 70 104 82"/></g>' +
    '<circle cx="60" cy="60" r="10" fill="#e8eef5"/>' +
    '</svg>');

  var DATA = {
    pantheon: {
      pt: {
        name: 'Pantheon Industries Corp',
        tradeName: 'Pantheon',
        formerName: ['Pantheon Engenharia Ltda. (1987–2004)', 'Grupo Pantheon (2004–2015)'],
        logo: { src: LOGO_PANTHEON, file: 'Pantheon Industries logo.svg', width: 230, alt: 'Logotipo da Pantheon Industries Corp' },
        image: { src: HQ_PANTHEON, file: 'Pantheon Tower São Paulo.jpg', width: 250, alt: 'Torre Pantheon' },
        imageCaption: 'Torre Pantheon, sede do grupo em São Paulo',
        type: 'public',
        tradedAs: ['[[B3 (bolsa de valores)|B3]]: PTHN3', '[[Bolsa de Valores de Nova Iorque|NYSE]]: PTH'],
        isin: 'BRPTHNACNOR0',
        industry: ['[[Conglomerado]]', '[[Engenharia]]', '[[Energia]]', '[[Tecnologia da informação|Tecnologia]]'],
        founded: { date: '1987-03-14', place: '[[São Paulo]], Brasil', age: true },
        founders: ['Helena Vasconcelos', 'Ricardo Amaral'],
        hqCity: '[[São Paulo]]', hqCountry: 'Brasil',
        numLocations: { value: '142 unidades', year: '2025' },
        areaServed: ['Mundial'],
        keyPeople: [
          { name: 'Helena Vasconcelos', role: 'presidente do conselho' },
          { name: 'Marcos Teixeira', role: '[[CEO]]' },
          { name: 'Juliana Prado', role: 'CFO' }
        ],
        products: ['Turbinas industriais', 'Sistemas de automação', 'Semicondutores', 'Software empresarial'],
        brands: ['Pantheon Energy', 'Atlas Robotics', 'Vesta Cloud'],
        services: ['Engenharia', 'Consultoria', '[[Computação em nuvem]]'],
        revenue: { value: 'R$ 84,2 bilhões', year: '2025', trend: 'increase' },
        operatingIncome: { value: 'R$ 12,7 bilhões', year: '2025', trend: 'increase' },
        netIncome: { value: 'R$ 8,9 bilhões', year: '2025', trend: 'decrease' },
        assets: { value: 'R$ 231,5 bilhões', year: '2025', trend: 'increase' },
        equity: { value: 'R$ 97,3 bilhões', year: '2025', trend: 'steady' },
        marketCap: { value: 'R$ 190,4 bilhões', year: '2025', trend: 'increase' },
        netWorth: { value: 'R$ 102,6 bilhões', year: '2025', trend: 'increase' },
        slogan: 'Construindo o amanhã',
        employees: { value: '68.400', year: '2025' },
        divisions: ['Pantheon Energy', 'Pantheon Digital', 'Pantheon Mobility'],
        subsidiaries: ['Atlas Robotics S.A.', 'Vesta Cloud Ltda.', 'Orion Semicondutores', 'Pantheon Capital'],
        website: 'https://pantheon-industries.example',
        look: { boxLang: 'pt' }
      },
      en: {
        name: 'Pantheon Industries Corp',
        tradeName: 'Pantheon',
        formerName: ['Pantheon Engenharia Ltda. (1987–2004)', 'Pantheon Group (2004–2015)'],
        logo: { src: LOGO_PANTHEON, file: 'Pantheon Industries logo.svg', width: 230, alt: 'Pantheon Industries Corp logo' },
        image: { src: HQ_PANTHEON, file: 'Pantheon Tower São Paulo.jpg', width: 250, alt: 'Pantheon Tower' },
        imageCaption: 'Pantheon Tower, the group headquarters in São Paulo',
        type: 'public',
        tradedAs: ['[[B3 (stock exchange)|B3]]: PTHN3', '[[New York Stock Exchange|NYSE]]: PTH'],
        isin: 'BRPTHNACNOR0',
        industry: ['[[Conglomerate (company)|Conglomerate]]', '[[Engineering]]', '[[Energy industry|Energy]]', '[[Information technology|Technology]]'],
        founded: { date: '1987-03-14', place: '[[São Paulo]], Brazil', age: true },
        founders: ['Helena Vasconcelos', 'Ricardo Amaral'],
        hqCity: '[[São Paulo]]', hqCountry: 'Brazil',
        numLocations: { value: '142', year: '2025' },
        areaServed: ['Worldwide'],
        keyPeople: [
          { name: 'Helena Vasconcelos', role: 'chair' },
          { name: 'Marcos Teixeira', role: '[[Chief executive officer|CEO]]' },
          { name: 'Juliana Prado', role: 'CFO' }
        ],
        products: ['Industrial turbines', 'Automation systems', 'Semiconductors', 'Enterprise software'],
        brands: ['Pantheon Energy', 'Atlas Robotics', 'Vesta Cloud'],
        services: ['Engineering', 'Consulting', '[[Cloud computing]]'],
        revenue: { value: 'US$15.3 billion', year: '2025', trend: 'increase' },
        operatingIncome: { value: 'US$2.31 billion', year: '2025', trend: 'increase' },
        netIncome: { value: 'US$1.62 billion', year: '2025', trend: 'decrease' },
        assets: { value: 'US$42.1 billion', year: '2025', trend: 'increase' },
        equity: { value: 'US$17.7 billion', year: '2025', trend: 'steady' },
        marketCap: { value: 'US$34.5 billion', year: '2025', trend: 'increase' },
        netWorth: { value: 'US$18.6 billion', year: '2025', trend: 'increase' },
        slogan: 'Building tomorrow',
        employees: { value: '68,400', year: '2025' },
        divisions: ['Pantheon Energy', 'Pantheon Digital', 'Pantheon Mobility'],
        subsidiaries: ['Atlas Robotics S.A.', 'Vesta Cloud Ltda.', 'Orion Semiconductors', 'Pantheon Capital'],
        website: 'https://pantheon-industries.example',
        look: { boxLang: 'en', dateFormat: 'dmy' }
      }
    },

    aurora: {
      pt: {
        name: 'Aurora Holdings S.A.',
        logo: { src: LOGO_AURORA, file: 'Aurora Holdings logo.svg', width: 220, alt: 'Logotipo da Aurora Holdings' },
        type: 'holding',
        tradedAs: ['[[B3 (bolsa de valores)|B3]]: AURH4'],
        industry: ['Investimentos', 'Varejo', 'Logística', 'Mercado imobiliário'],
        founded: { date: '2001-08-22', place: '[[Rio de Janeiro]]', age: true },
        founders: ['Família Moreira'],
        hqCity: '[[Rio de Janeiro]]', hqCountry: 'Brasil',
        areaServed: ['[[América Latina]]', '[[Península Ibérica]]'],
        keyPeople: [
          { name: 'Augusto Moreira', role: 'presidente do conselho' },
          { name: 'Beatriz Lins', role: 'diretora-presidente' }
        ],
        revenue: { value: 'R$ 21,4 bilhões', year: '2025', trend: 'increase' },
        netIncome: { value: 'R$ 1,9 bilhão', year: '2025', trend: 'increase' },
        aum: { value: 'R$ 58 bilhões', year: '2025', trend: 'increase' },
        assets: { value: 'R$ 74,6 bilhões', year: '2025', trend: 'increase' },
        owner: ['Família Moreira (62%)', 'Ações em circulação (38%)'],
        employees: { value: '31.200', year: '2025' },
        subsidiaries: ['Aurora Varejo', 'Aurora Log', 'Aurora Imóveis', 'Banco Aurora', 'Aurora Ibérica (Portugal)'],
        website: 'aurora-holdings.example',
        custom: [{ kind: 'row', label: 'Lema', value: "''Investindo em cada amanhecer''", after: 'end' }],
        look: { boxLang: 'pt' }
      },
      en: {
        name: 'Aurora Holdings S.A.',
        logo: { src: LOGO_AURORA, file: 'Aurora Holdings logo.svg', width: 220, alt: 'Aurora Holdings logo' },
        type: 'holding',
        tradedAs: ['[[B3 (stock exchange)|B3]]: AURH4'],
        industry: ['Investment', 'Retail', 'Logistics', 'Real estate'],
        founded: { date: '2001-08-22', place: '[[Rio de Janeiro]], Brazil', age: true },
        founders: ['Moreira family'],
        hqCity: '[[Rio de Janeiro]]', hqCountry: 'Brazil',
        areaServed: ['[[Latin America]]', '[[Iberian Peninsula]]'],
        keyPeople: [
          { name: 'Augusto Moreira', role: 'chairman' },
          { name: 'Beatriz Lins', role: 'CEO' }
        ],
        revenue: { value: 'US$3.9 billion', year: '2025', trend: 'increase' },
        netIncome: { value: 'US$345 million', year: '2025', trend: 'increase' },
        aum: { value: 'US$10.5 billion', year: '2025', trend: 'increase' },
        assets: { value: 'US$13.6 billion', year: '2025', trend: 'increase' },
        owner: ['Moreira family (62%)', 'Free float (38%)'],
        employees: { value: '31,200', year: '2025' },
        subsidiaries: ['Aurora Varejo', 'Aurora Log', 'Aurora Imóveis', 'Banco Aurora', 'Aurora Ibérica (Portugal)'],
        website: 'aurora-holdings.example',
        custom: [{ kind: 'row', label: 'Motto', value: "''Investing in every sunrise''", after: 'end' }],
        look: { boxLang: 'en', dateFormat: 'mdy' }
      }
    },

    nimbus: {
      pt: {
        name: 'Nimbus Labs',
        logo: { src: LOGO_NIMBUS, file: 'Nimbus Labs logo.svg', width: 200, alt: 'Logotipo da Nimbus Labs' },
        type: 'startup',
        industry: ['[[Computação de borda]]', '[[Software como serviço]]'],
        founded: { date: '2021-05', place: '[[Florianópolis]]', age: true },
        founders: ['Camila Rocha', 'Diego Hartmann', 'Yuki Tanaka'],
        hqCity: '[[Florianópolis]]', hqCountry: 'Brasil',
        keyPeople: [{ name: 'Camila Rocha', role: 'CEO' }, { name: 'Yuki Tanaka', role: 'CTO' }],
        products: ['Nimbus Edge', 'Nimbus Sync', 'Nimbus Observe'],
        employees: { value: '85', year: '2026' },
        parent: '',
        website: 'https://nimbuslabs.example',
        custom: [
          { kind: 'header', label: 'Financiamento', value: '', after: 'end' },
          { kind: 'row', label: 'Rodadas', value: 'Seed (2021)\nSérie A (2023)\nSérie B (2025)', after: 'end' },
          { kind: 'row', label: 'Total captado', value: 'US$ 48 milhões', after: 'end' },
          { kind: 'row', label: 'Avaliação', value: 'US$ 310 milhões (2025)', after: 'end' }
        ],
        look: { boxLang: 'pt', titleBg: '#d6f5f0' }
      },
      en: {
        name: 'Nimbus Labs',
        logo: { src: LOGO_NIMBUS, file: 'Nimbus Labs logo.svg', width: 200, alt: 'Nimbus Labs logo' },
        type: 'startup',
        industry: ['[[Edge computing]]', '[[Software as a service]]'],
        founded: { date: '2021-05', place: '[[Florianópolis]], Brazil', age: true },
        founders: ['Camila Rocha', 'Diego Hartmann', 'Yuki Tanaka'],
        hqCity: '[[Florianópolis]]', hqCountry: 'Brazil',
        keyPeople: [{ name: 'Camila Rocha', role: 'CEO' }, { name: 'Yuki Tanaka', role: 'CTO' }],
        products: ['Nimbus Edge', 'Nimbus Sync', 'Nimbus Observe'],
        employees: { value: '85', year: '2026' },
        website: 'https://nimbuslabs.example',
        custom: [
          { kind: 'header', label: 'Funding', value: '', after: 'end' },
          { kind: 'row', label: 'Rounds', value: 'Seed (2021)\nSeries A (2023)\nSeries B (2025)', after: 'end' },
          { kind: 'row', label: 'Total raised', value: 'US$48 million', after: 'end' },
          { kind: 'row', label: 'Valuation', value: 'US$310 million (2025)', after: 'end' }
        ],
        look: { boxLang: 'en', titleBg: '#d6f5f0' }
      }
    },
    /* ---------- Modelos inspirados em franquias (fan-made, dados in-universe) ---------- */
    arasaka: {
      pt: {
        name: 'Arasaka Corporation',
        nativeName: '荒坂', nativeNameLang: 'ja', romanizedName: 'Arasaka',
        logo: { src: EMB_ARASAKA, file: 'Arasaka emblem (fan-made).svg', width: 110, alt: 'Emblema ilustrativo' },
        logoCaption: 'Emblema ilustrativo (não oficial)',
        type: 'custom', typeCustom: '[[Megacorporação]] de capital aberto',
        tradedAs: ['World Stock Exchange (~560 milhões de ações)'],
        industry: ['Segurança corporativa', 'Serviços bancários', 'Manufatura', 'Armamentos', '[[Cyberware]]'],
        founded: { date: '1915', place: '[[Chuo-ku]], [[Tóquio]], Japão', age: false },
        founders: ['Sasai Arasaka'],
        hqCity: 'Torre Arasaka, [[Tóquio]]', hqCountry: 'Japão',
        areaServed: ['Mundial'],
        keyPeople: [
          { name: 'Saburo Arasaka', role: 'presidente do conselho e CEO histórico' },
          { name: 'Yorinobu Arasaka', role: 'CEO (2077)' },
          { name: 'Hanako Arasaka', role: 'executiva' }
        ],
        products: ['Armas e armaduras', 'Veículos militares', 'Cyberware (Mantis Blades, Gorilla Arms)', 'Motocicleta Kusanagi CT-3X', 'Biochip Relic'],
        services: ['Segurança corporativa', 'Serviços bancários', 'Serviços policiais'],
        assets: { value: '€$ 890 bilhões', year: '2077', trend: 'increase' },
        owner: ['Família Arasaka (~54%)'],
        employees: { value: 'Mais de 1.000.000', year: '2045' },
        subsidiaries: ['Arasaka Security', 'Arasaka Bank', 'Arasaka Manufacturing', 'Arasaka America', 'Arasaka European Group', 'Arasaka Police Services', 'Sato Commercial Shipping'],
        custom: [
          { kind: 'header', label: 'Universo ficcional', value: '', after: 'website' },
          { kind: 'row', label: 'Franquia', value: "''[[Cyberpunk]]''", after: 'website' },
          { kind: 'row', label: 'Situação', value: 'Em operação (2077)', after: 'website' },
          { kind: 'row', label: 'Rivais', value: 'Militech\nKang Tao\nNN54', after: 'website' },
          { kind: 'row', label: 'Conflitos', value: '[[Quarta Guerra Corporativa]] (2022–2025)', after: 'website' }
        ],
        footnotes: 'Dados do universo ficcional, adaptados de Cyberpunk Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'pt', titleBg: '#0d0f14', titleColor: '#ffffff', headerBg: '#d4dcef' }
      },
      en: {
        name: 'Arasaka Corporation',
        nativeName: '荒坂', nativeNameLang: 'ja', romanizedName: 'Arasaka',
        logo: { src: EMB_ARASAKA, file: 'Arasaka emblem (fan-made).svg', width: 110, alt: 'Illustrative emblem' },
        logoCaption: 'Illustrative emblem (unofficial)',
        type: 'custom', typeCustom: 'Publicly traded [[megacorporation]]',
        tradedAs: ['World Stock Exchange (~560 million shares)'],
        industry: ['Corporate security', 'Banking', 'Manufacturing', 'Arms', '[[Cyberware]]'],
        founded: { date: '1915', place: '[[Chūō, Tokyo|Chuo-ku]], [[Tokyo]], Japan', age: false },
        founders: ['Sasai Arasaka'],
        hqCity: 'Arasaka Tower, [[Tokyo]]', hqCountry: 'Japan',
        areaServed: ['Worldwide'],
        keyPeople: [
          { name: 'Saburo Arasaka', role: 'chairman and long-time CEO' },
          { name: 'Yorinobu Arasaka', role: 'CEO (2077)' },
          { name: 'Hanako Arasaka', role: 'executive' }
        ],
        products: ['Weapons and armor', 'Military vehicles', 'Cyberware (Mantis Blades, Gorilla Arms)', 'Kusanagi CT-3X motorcycle', 'Relic biochip'],
        services: ['Corporate security', 'Banking', 'Police services'],
        assets: { value: '€$890 billion', year: '2077', trend: 'increase' },
        owner: ['Arasaka family (~54%)'],
        employees: { value: 'Over 1,000,000', year: '2045' },
        subsidiaries: ['Arasaka Security', 'Arasaka Bank', 'Arasaka Manufacturing', 'Arasaka America', 'Arasaka European Group', 'Arasaka Police Services', 'Sato Commercial Shipping'],
        custom: [
          { kind: 'header', label: 'Fictional universe', value: '', after: 'website' },
          { kind: 'row', label: 'Franchise', value: "''[[Cyberpunk]]''", after: 'website' },
          { kind: 'row', label: 'Status', value: 'Active (2077)', after: 'website' },
          { kind: 'row', label: 'Rivals', value: 'Militech\nKang Tao\nNN54', after: 'website' },
          { kind: 'row', label: 'Conflicts', value: '[[Fourth Corporate War]] (2022–2025)', after: 'website' }
        ],
        footnotes: 'In-universe data, adapted from the Cyberpunk Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'en', titleBg: '#0d0f14', titleColor: '#ffffff', headerBg: '#d4dcef' }
      }
    },

    militech: {
      pt: {
        name: 'Militech International Armaments',
        tradeName: 'Militech',
        formerName: ['Armatech-Luccessi International', 'Militech Arms International'],
        logo: { src: EMB_MILITECH, file: 'Militech emblem (fan-made).svg', width: 110, alt: 'Emblema ilustrativo' },
        logoCaption: 'Emblema ilustrativo (não oficial)',
        type: 'custom', typeCustom: '[[Megacorporação]] de capital aberto',
        tradedAs: ['Mercado mundial (430 milhões de ações)'],
        industry: ['[[Indústria de armamentos|Armamentos]]', 'Veículos e aeronaves militares', '[[Empresa militar privada|Contratação militar privada]]', 'Serviços policiais'],
        founded: { date: '1996', place: '', age: false },
        founders: ['Antonio Luccessi'],
        hqCity: 'Torre Militech, [[Rosslyn (Virgínia)|Rosslyn]], Virgínia', hqCountry: 'Estados Unidos',
        areaServed: ['Mundial'],
        keyPeople: [
          { name: 'Donald Lundee', role: 'CEO' },
          { name: 'Rosalind Myers', role: 'ex-CEO; depois presidente da NUSA' },
          { name: 'Roland Yee', role: 'membro do conselho' }
        ],
        products: ['Armas leves e pesadas', 'Mísseis', 'Blindados e tanques', 'Aeronaves, navios e submarinos', 'Drones', 'Armaduras e cyberware', 'ACPA (armadura pessoal de combate assistido)'],
        services: ['Contratação militar privada', 'Serviços policiais'],
        assets: { value: '€$ 432 bilhões', year: '2020', trend: 'none' },
        owner: ['[[Nova União dos Estados Americanos|NUSA]] (nacionalizada após 2023)'],
        employees: { value: '~680.000 (incl. subsidiárias)', year: '' },
        subsidiaries: ['Militech Technologies', 'Militech Military Contracting', 'Militech Police Services', 'Militech Heavy Industries', 'Militech Cybernetics International', 'Militech Aerospace', 'Militech Shipping', 'Kunoshita Chipware', 'Kwikee Stop'],
        custom: [
          { kind: 'header', label: 'Universo ficcional', value: '', after: 'website' },
          { kind: 'row', label: 'Franquia', value: "''[[Cyberpunk]]''", after: 'website' },
          { kind: 'row', label: 'Situação', value: 'Nacionalizada pela NUSA; independência parcial em 2077', after: 'website' },
          { kind: 'row', label: 'Aliados', value: 'NUSA\nLazarus Group', after: 'website' },
          { kind: 'row', label: 'Rival', value: 'Arasaka', after: 'website' },
          { kind: 'row', label: 'Valor pós-nacionalização', value: '~€$ 1,2 trilhão', after: 'website' }
        ],
        footnotes: 'Dados do universo ficcional, adaptados de Cyberpunk Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'pt', titleBg: '#2f3a24', titleColor: '#f3e7b8', headerBg: '#e2dcb8' }
      },
      en: {
        name: 'Militech International Armaments',
        tradeName: 'Militech',
        formerName: ['Armatech-Luccessi International', 'Militech Arms International'],
        logo: { src: EMB_MILITECH, file: 'Militech emblem (fan-made).svg', width: 110, alt: 'Illustrative emblem' },
        logoCaption: 'Illustrative emblem (unofficial)',
        type: 'custom', typeCustom: 'Publicly traded [[megacorporation]]',
        tradedAs: ['World market (430 million shares)'],
        industry: ['[[Arms industry|Arms]]', 'Military vehicles and aircraft', '[[Private military company|Private military contracting]]', 'Police services'],
        founded: { date: '1996', place: '', age: false },
        founders: ['Antonio Luccessi'],
        hqCity: 'Militech Tower, [[Rosslyn, Virginia|Rosslyn]], Virginia', hqCountry: 'U.S.',
        areaServed: ['Worldwide'],
        keyPeople: [
          { name: 'Donald Lundee', role: 'CEO' },
          { name: 'Rosalind Myers', role: 'former CEO; later NUSA president' },
          { name: 'Roland Yee', role: 'board member' }
        ],
        products: ['Small arms and heavy weapons', 'Missiles', 'Armored vehicles and tanks', 'Aircraft, ships and submarines', 'Drones', 'Armor and cyberware', 'ACPA (Assisted Combat Personal Armor)'],
        services: ['Private military contracting', 'Police services'],
        assets: { value: '€$432 billion', year: '2020', trend: 'none' },
        owner: ['[[New United States of America|NUSA]] (nationalized after 2023)'],
        employees: { value: '~680,000 (incl. subsidiaries)', year: '' },
        subsidiaries: ['Militech Technologies', 'Militech Military Contracting', 'Militech Police Services', 'Militech Heavy Industries', 'Militech Cybernetics International', 'Militech Aerospace', 'Militech Shipping', 'Kunoshita Chipware', 'Kwikee Stop'],
        custom: [
          { kind: 'header', label: 'Fictional universe', value: '', after: 'website' },
          { kind: 'row', label: 'Franchise', value: "''[[Cyberpunk]]''", after: 'website' },
          { kind: 'row', label: 'Status', value: 'Nationalized by the NUSA; partially independent by 2077', after: 'website' },
          { kind: 'row', label: 'Allies', value: 'NUSA\nLazarus Group', after: 'website' },
          { kind: 'row', label: 'Rival', value: 'Arasaka', after: 'website' },
          { kind: 'row', label: 'Value after nationalization', value: '~€$1.2 trillion', after: 'website' }
        ],
        footnotes: 'In-universe data, adapted from the Cyberpunk Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'en', titleBg: '#2f3a24', titleColor: '#f3e7b8', headerBg: '#e2dcb8' }
      }
    },

    atlas: {
      pt: {
        name: 'Atlas Corporation',
        tradeName: 'Atlas',
        logo: { src: EMB_ATLAS, file: 'Atlas emblem (fan-made).svg', width: 110, alt: 'Emblema ilustrativo' },
        logoCaption: 'Emblema ilustrativo (não oficial)',
        type: 'custom', typeCustom: '[[Empresa militar privada]]',
        industry: ['Contratação militar', '[[Bioengenharia]]', '[[Robótica]]', 'Desenvolvimento de armas', 'Tecnologia hover'],
        founded: { date: '2035-02', place: '[[Colorado Springs]]', age: false },
        founders: ['Jonathan Irons'],
        hqCity: 'New Vision City', hqCountry: 'nação desértica não identificada',
        areaServed: ['Mundial'],
        keyPeople: [
          { name: 'Jonathan Irons', role: 'fundador e CEO' },
          { name: 'o Director', role: 'chefe da Atlas (enredos posteriores)' }
        ],
        products: ['Exoesqueletos militares patenteados', 'Armas e munições impressas em 3D', 'Armas e veículos hover', 'IA Iron Will', 'Drones Reaper', 'Sky Carrier'],
        divisions: ['Division A (código e IA)', 'Fundação "United as One"'],
        custom: [
          { kind: 'row', label: 'Sedes europeias', value: 'Bélgica e Suíça (2044)', after: 'hq' },
          { kind: 'header', label: 'Universo ficcional', value: '', after: 'website' },
          { kind: 'row', label: 'Franquia', value: "''[[Call of Duty]]''", after: 'website' },
          { kind: 'row', label: 'Aparições', value: "''Advanced Warfare''\n''Exo Zombies''\n''Call of Duty: Mobile''\n''Modern Warfare III''\n''Warzone 2'' / ''Warzone Mobile''", after: 'website' },
          { kind: 'row', label: 'Afiliações', value: 'Assento no [[Conselho de Segurança das Nações Unidas|Conselho de Segurança da ONU]]', after: 'website' },
          { kind: 'row', label: 'Prêmios', value: 'Technological Innovation Award (2051)', after: 'website' },
          { kind: 'row', label: 'Origem do nome', value: '[[Atlas (mitologia)|Atlas]], titã da mitologia grega', after: 'website' }
        ],
        footnotes: 'Dados do universo ficcional, adaptados de Call of Duty Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'pt', titleBg: '#13202e', titleColor: '#e8eef5', headerBg: '#d3dde8' }
      },
      en: {
        name: 'Atlas Corporation',
        tradeName: 'Atlas',
        logo: { src: EMB_ATLAS, file: 'Atlas emblem (fan-made).svg', width: 110, alt: 'Illustrative emblem' },
        logoCaption: 'Illustrative emblem (unofficial)',
        type: 'custom', typeCustom: '[[Private military company]]',
        industry: ['Military contracting', '[[Bioengineering]]', '[[Robotics]]', 'Weapons development', 'Hover technology'],
        founded: { date: '2035-02', place: '[[Colorado Springs, Colorado|Colorado Springs]]', age: false },
        founders: ['Jonathan Irons'],
        hqCity: 'New Vision City', hqCountry: 'unnamed desert nation',
        areaServed: ['Worldwide'],
        keyPeople: [
          { name: 'Jonathan Irons', role: 'founder and CEO' },
          { name: 'the Director', role: 'head of Atlas (later storylines)' }
        ],
        products: ['Patented military exoskeletons', '3D-printed weapons and munitions', 'Hover weapons and vehicles', 'Iron Will AI', 'Reaper drones', 'Sky Carrier'],
        divisions: ['Division A (coding and AI)', '"United as One" Foundation'],
        custom: [
          { kind: 'row', label: 'European HQs', value: 'Belgium and Switzerland (2044)', after: 'hq' },
          { kind: 'header', label: 'Fictional universe', value: '', after: 'website' },
          { kind: 'row', label: 'Franchise', value: "''[[Call of Duty]]''", after: 'website' },
          { kind: 'row', label: 'Appearances', value: "''Advanced Warfare''\n''Exo Zombies''\n''Call of Duty: Mobile''\n''Modern Warfare III''\n''Warzone 2'' / ''Warzone Mobile''", after: 'website' },
          { kind: 'row', label: 'Affiliations', value: 'Seat on the [[United Nations Security Council|UN Security Council]]', after: 'website' },
          { kind: 'row', label: 'Awards', value: 'Technological Innovation Award (2051)', after: 'website' },
          { kind: 'row', label: 'Name origin', value: '[[Atlas (mythology)|Atlas]], Titan of Greek mythology', after: 'website' }
        ],
        footnotes: 'In-universe data, adapted from the Call of Duty Wiki (Fandom), CC BY-SA.',
        look: { boxLang: 'en', titleBg: '#13202e', titleColor: '#e8eef5', headerBg: '#d3dde8' }
      }
    }
  };


  /* Traduções da Pantheon para ES / FR / RU (os demais exemplos usam os dados em inglês com rótulos no idioma escolhido) */
  var OVERRIDES = {
    pantheon: {
      es: {
        formerName: ['Pantheon Engenharia Ltda. (1987–2004)', 'Grupo Pantheon (2004–2015)'],
        imageCaption: 'Torre Pantheon, sede del grupo en São Paulo',
        industry: ['[[Conglomerado]]', '[[Ingeniería]]', '[[Energía]]', '[[Tecnologías de la información|Tecnología]]'],
        founded: { date: '1987-03-14', place: '[[São Paulo]], Brasil', age: true },
        hqCountry: 'Brasil', areaServed: ['Mundial'],
        keyPeople: [{ name: 'Helena Vasconcelos', role: 'presidenta del consejo' }, { name: 'Marcos Teixeira', role: 'consejero delegado' }, { name: 'Juliana Prado', role: 'directora financiera' }],
        products: ['Turbinas industriales', 'Sistemas de automatización', 'Semiconductores', 'Software empresarial'],
        services: ['Ingeniería', 'Consultoría', '[[Computación en la nube]]'],
        revenue: { value: '14 100 millones de €', year: '2025', trend: 'increase' },
        operatingIncome: { value: '2130 millones de €', year: '2025', trend: 'increase' },
        netIncome: { value: '1490 millones de €', year: '2025', trend: 'decrease' },
        marketCap: { value: '31 800 millones de €', year: '2025', trend: 'increase' },
        assets: { value: '38 700 millones de €', year: '2025', trend: 'increase' },
        equity: { value: '16 300 millones de €', year: '2025', trend: 'steady' },
        employees: { value: '68 400', year: '2025' },
        slogan: 'Construyendo el mañana',
        subsidiaries: ['Atlas Robotics S.A.', 'Vesta Cloud Ltda.', 'Orion Semiconductores', 'Pantheon Capital']
      },
      fr: {
        formerName: ['Pantheon Engenharia Ltda. (1987–2004)', 'Groupe Pantheon (2004–2015)'],
        imageCaption: 'La tour Pantheon, siège du groupe à São Paulo',
        industry: ['[[Conglomérat]]', '[[Ingénierie]]', '[[Énergie]]', '[[Technologies de l’information|Technologie]]'],
        founded: { date: '1987-03-14', place: '[[São Paulo]] (Brésil)', age: true },
        hqCountry: 'Brésil', areaServed: ['Monde entier'],
        keyPeople: [{ name: 'Helena Vasconcelos', role: 'présidente du conseil' }, { name: 'Marcos Teixeira', role: 'directeur général' }, { name: 'Juliana Prado', role: 'directrice financière' }],
        products: ['Turbines industrielles', 'Systèmes d’automatisation', 'Semi-conducteurs', 'Logiciels d’entreprise'],
        services: ['Ingénierie', 'Conseil', '[[Informatique en nuage]]'],
        revenue: { value: '14,1 milliards €', year: '2025', trend: 'increase' },
        operatingIncome: { value: '2,13 milliards €', year: '2025', trend: 'increase' },
        netIncome: { value: '1,49 milliard €', year: '2025', trend: 'decrease' },
        marketCap: { value: '31,8 milliards €', year: '2025', trend: 'increase' },
        assets: { value: '38,7 milliards €', year: '2025', trend: 'increase' },
        equity: { value: '16,3 milliards €', year: '2025', trend: 'steady' },
        employees: { value: '68 400', year: '2025' },
        slogan: 'Bâtir demain',
        subsidiaries: ['Atlas Robotics S.A.', 'Vesta Cloud Ltda.', 'Orion Semi-conducteurs', 'Pantheon Capital']
      },
      ru: {
        tradeName: 'Пантеон',
        formerName: ['Pantheon Engenharia Ltda. (1987–2004)', 'Группа «Пантеон» (2004–2015)'],
        imageCaption: 'Башня «Пантеон» — штаб-квартира группы в Сан-Паулу',
        industry: ['[[Конгломерат]]', '[[Инжиниринг]]', '[[Энергетика]]', '[[Информационные технологии]]'],
        founded: { date: '1987-03-14', place: '[[Сан-Паулу]], Бразилия', age: true },
        hqCity: '[[Сан-Паулу]]', hqCountry: 'Бразилия', areaServed: ['По всему миру'],
        keyPeople: [{ name: 'Элена Васконселус', role: 'председатель совета директоров' }, { name: 'Маркус Тейшейра', role: 'генеральный директор' }, { name: 'Жулиана Праду', role: 'финансовый директор' }],
        founders: ['Элена Васконселус', 'Рикарду Амарал'],
        products: ['Промышленные турбины', 'Системы автоматизации', 'Полупроводники', 'Корпоративное ПО'],
        services: ['Инжиниринг', 'Консалтинг', '[[Облачные вычисления]]'],
        revenue: { value: '$15,3 млрд', year: '2025', trend: 'increase' },
        operatingIncome: { value: '$2,31 млрд', year: '2025', trend: 'increase' },
        netIncome: { value: '$1,62 млрд', year: '2025', trend: 'decrease' },
        marketCap: { value: '$34,5 млрд', year: '2025', trend: 'increase' },
        assets: { value: '$42,1 млрд', year: '2025', trend: 'increase' },
        equity: { value: '$17,7 млрд', year: '2025', trend: 'steady' },
        employees: { value: '68 400', year: '2025' },
        slogan: 'Строим завтрашний день',
        subsidiaries: ['Atlas Robotics S.A.', 'Vesta Cloud Ltda.', 'Orion Semicondutores', 'Pantheon Capital']
      }
    }
  };

  /* Conteúdo extra de página (caixas e notas) aplicado depois da geração automática */
  var EXTRAS = {
    pantheon: {
      pt: { boxes: [{ kind: 'quote', where: 'history', align: 'right', width: 18, text: 'Não construímos produtos; construímos as bases sobre as quais outros constroem.', author: 'Helena Vasconcelos, 1994' }],
            refs: [{ key: 'fundacao', group: 'note', text: 'A empresa foi registrada como Pantheon Engenharia Ltda. e adotou o nome atual em 2015.' }], leadNote: '{{ref|fundacao}}' },
      en: { boxes: [{ kind: 'quote', where: 'history', align: 'right', width: 18, text: 'We do not build products; we build the foundations others build on.', author: 'Helena Vasconcelos, 1994' }],
            refs: [{ key: 'founding', group: 'note', text: 'The company was registered as Pantheon Engenharia Ltda. and adopted its current name in 2015.' }], leadNote: '{{ref|founding}}' },
      es: { boxes: [{ kind: 'quote', where: 'history', align: 'right', width: 18, text: 'No construimos productos; construimos los cimientos sobre los que otros construyen.', author: 'Helena Vasconcelos, 1994' }],
            refs: [{ key: 'fundacion', group: 'note', text: 'La empresa se registró como Pantheon Engenharia Ltda. y adoptó su nombre actual en 2015.' }], leadNote: '{{ref|fundacion}}' },
      fr: { boxes: [{ kind: 'quote', where: 'history', align: 'right', width: 18, text: 'Nous ne construisons pas des produits ; nous construisons les fondations sur lesquelles d’autres bâtissent.', author: 'Helena Vasconcelos, 1994' }],
            refs: [{ key: 'fondation', group: 'note', text: 'L’entreprise a été immatriculée sous le nom de Pantheon Engenharia Ltda. et a adopté son nom actuel en 2015.' }], leadNote: '{{ref|fondation}}' },
      ru: { boxes: [{ kind: 'quote', where: 'history', align: 'right', width: 18, text: 'Мы строим не продукты, а фундамент, на котором строят другие.', author: 'Элена Васконселус, 1994' }],
            refs: [{ key: 'osnovanie', group: 'note', text: 'Компания была зарегистрирована как Pantheon Engenharia Ltda. и получила нынешнее название в 2015 году.' }], leadNote: '{{ref|osnovanie}}' }
    },
    arasaka: { en: { refs: [{ key: 'fandom', group: 'ref', text: '[https://cyberpunk.fandom.com/wiki/Arasaka "Arasaka"]. Cyberpunk Wiki (Fandom). CC BY-SA.' }], leadNote: '{{ref|fandom}}',
      boxes: [{ kind: 'message', where: 'lead', style: 'notice', text: "This article describes a corporation from a fictional universe (''[[Cyberpunk]]''). Fan-made template." }] } },
    militech: { en: { refs: [{ key: 'fandom', group: 'ref', text: '[https://cyberpunk.fandom.com/wiki/Militech "Militech"]. Cyberpunk Wiki (Fandom). CC BY-SA.' }], leadNote: '{{ref|fandom}}',
      boxes: [{ kind: 'message', where: 'lead', style: 'notice', text: "This article describes a corporation from a fictional universe (''[[Cyberpunk]]''). Fan-made template." }] } },
    atlas: { en: { refs: [{ key: 'fandom', group: 'ref', text: '[https://callofduty.fandom.com/wiki/Atlas_Corporation "Atlas Corporation"]. Call of Duty Wiki (Fandom). CC BY-SA.' }], leadNote: '{{ref|fandom}}',
      boxes: [{ kind: 'message', where: 'lead', style: 'notice', text: "This article describes a corporation from a fictional universe (''[[Call of Duty]]''). Fan-made template." }] } }
  };
  ['arasaka', 'militech', 'atlas'].forEach(function (id) {
    var e = EXTRAS[id].en, src = e.refs[0].text;
    var fr = { pt: 'Este artigo descreve uma corporação de um universo ficcional', es: 'Este artículo describe una corporación de un universo ficticio', fr: 'Cet article décrit une entreprise d’un univers de fiction', ru: 'Статья описывает корпорацию из вымышленной вселенной' };
    var fan = { pt: 'Modelo fan-made.', es: 'Plantilla fan-made.', fr: 'Modèle fan-made.', ru: 'Фанатский шаблон.' };
    var fr2 = /Call of Duty/.test(src) ? 'Call of Duty' : 'Cyberpunk';
    Object.keys(fr).forEach(function (l) {
      EXTRAS[id][l] = { refs: e.refs, leadNote: e.leadNote, boxes: [{ kind: 'message', where: 'lead', style: 'notice', text: fr[l] + " (''[[" + fr2 + "]]''). " + fan[l] }] };
    });
  });

  window.WCE_PRESETS = {
    list: [
      { id: 'pantheon', name: 'Pantheon Industries Corp', desc: { pt: 'conglomerado de capital aberto', en: 'public conglomerate' } },
      { id: 'aurora', name: 'Aurora Holdings S.A.', desc: { pt: 'holding familiar', en: 'family holding company' } },
      { id: 'nimbus', name: 'Nimbus Labs', desc: { pt: 'startup com campos personalizados', en: 'startup with custom fields' } },
      { id: 'arasaka', group: 'fan', name: 'Arasaka', desc: { pt: 'megacorporação (Cyberpunk)', en: 'megacorporation (Cyberpunk)' } },
      { id: 'militech', group: 'fan', name: 'Militech', desc: { pt: 'megacorporação bélica (Cyberpunk)', en: 'arms megacorporation (Cyberpunk)' } },
      { id: 'atlas', group: 'fan', name: 'Atlas Corporation', desc: { pt: 'empresa militar privada (Call of Duty)', en: 'private military company (Call of Duty)' } }
    ],
    get: function (id, lang) {
      var d = DATA[id];
      if (!d) return null;
      var base = JSON.parse(JSON.stringify(d[lang] || d.en));
      if (!d[lang]) {
        base.look = base.look || {};
        base.look.boxLang = lang;
        var ov = OVERRIDES[id] && OVERRIDES[id][lang];
        if (ov) Object.keys(ov).forEach(function (k) { base[k] = JSON.parse(JSON.stringify(ov[k])); });
      }
      var ex = EXTRAS[id] && (EXTRAS[id][lang] || EXTRAS[id].en);
      if (ex) base.pageExtra = JSON.parse(JSON.stringify(ex));
      return base;
    }
  };
})();
