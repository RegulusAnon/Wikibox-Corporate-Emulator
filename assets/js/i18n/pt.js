/*! Wikibox Corporate Emulator — Português (Brasil). Powered by Patheon Team */
(function () {
  'use strict';
  var I = window.WCE_I18N = window.WCE_I18N || {};
  var M = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  I.pt = {
    name: 'Português (BR)',
    locale: 'pt-BR',
    conj: 'e',
    inWord: 'em',
    date: function (p) {
      if (p.d) return p.d + ' de ' + M[p.m - 1] + ' de ' + p.y;
      if (p.m) return M[p.m - 1] + ' de ' + p.y;
      return String(p.y);
    },
    age: function (a) { return a < 1 ? ' (menos de um ano)' : ' (' + a + '&nbsp;ano' + (a === 1 ? '' : 's') + ')'; },

    box: {
      formerName: ['Nome anterior', 'Nomes anteriores'], tradeName: 'Nome comercial', type: 'Tipo', tradedAs: 'Cotação',
      isin: 'ISIN', industry: 'Indústria', predecessor: ['Antecessora', 'Antecessoras'], founded: 'Fundação',
      founders: ['Fundador', 'Fundadores'], defunct: 'Encerramento', fate: 'Destino', successor: ['Sucessora', 'Sucessoras'],
      hq: 'Sede', numLocations: 'Nº de locais', areaServed: 'Área servida', keyPeople: 'Pessoas-chave', products: 'Produtos',
      brands: 'Marcas', production: 'Produção', services: 'Serviços', revenue: 'Receita', operatingIncome: 'Lucro operacional',
      ebitda: 'EBITDA', netIncome: 'Lucro líquido', marketCap: 'Valor de mercado', netWorth: 'Valor líquido',
      aum: 'Ativos sob gestão', assets: 'Ativos totais', equity: 'Patrimônio líquido', owner: ['Proprietário', 'Proprietários'],
      members: 'Membros', employees: 'Empregados', parent: 'Empresa-mãe', divisions: ['Divisão', 'Divisões'],
      subsidiaries: ['Subsidiária', 'Subsidiárias'], slogan: 'Slogan', website: 'Website', footnotes: 'Notas / referências'
    },
    types: {
      public: ['Empresa de capital aberto', 'Empresa de capital aberto'], private: ['Empresa de capital fechado', 'Empresa de capital fechado'],
      holding: ['Holding', 'Holding'], subsidiary: ['Subsidiária', 'Subsidiária'], conglomerate: ['Conglomerado', 'Conglomerado'],
      startup: ['Startup', 'Startup'], stateOwned: ['Empresa estatal', 'Empresa estatal'],
      mixed: ['Sociedade de economia mista', 'Sociedade de economia mista'], cooperative: ['Cooperativa', 'Cooperativa'],
      jointVenture: ['Joint venture', 'Joint venture'], partnership: ['Sociedade de pessoas', 'Sociedade (direito)'],
      division: ['Divisão', 'Divisão (negócios)'], nonprofit: ['Organização sem fins lucrativos', 'Organização sem fins lucrativos'],
      ngo: ['Organização não governamental', 'Organização não governamental'], custom: ['Personalizado…', '']
    },

    page: {
      site: 'Corpopédia', tagline: 'A enciclopédia corporativa livre',
      from: 'Origem: {site}, a enciclopédia livre.', contents: 'Conteúdo', top: '(Início)',
      article: 'Artigo', talk: 'Discussão', read: 'Ler', edit: 'Editar', history: 'Ver histórico', search: 'Pesquisar em {site}',
      lastEdited: 'Esta página foi editada pela última vez em {date}.',
      footer: 'Este texto é disponibilizado nos termos de uma licença livre; termos adicionais podem se aplicar. Página simulada criada com o Wikibox Corporate Emulator.',
      categories: 'Categorias', notes: 'Notas', refs: 'Referências', missingRef: 'referência ausente'
    },

    gen: {
      sec: { history: 'História', operations: 'Atividades', leadership: 'Liderança', finances: 'Finanças', structure: 'Estrutura corporativa' },
      lead: function (o) {
        var s = "'''" + o.name + "'''" + (o.trade && o.trade !== o.name ? " (também conhecida como '''" + o.trade + "''')" : '') +
          ' é uma empresa' + (o.industry ? ' que atua nos setores de ' + o.industry : '') + (o.hq ? ', com sede em ' + o.hq : '') + '.';
        if (o.when || o.founders) s += ' Foi fundada' + (o.when ? ' em ' + o.when : '') + (o.founders ? ' por ' + o.founders : '') + '.';
        if (o.employees) s += ' Em ' + (o.employeesYear || 'seu último levantamento') + ', contava com ' + o.employees + ' funcionários.';
        return s;
      },
      history: function (o) {
        var s = 'A empresa foi fundada' + (o.when ? ' em ' + o.when : '') + (o.place ? ', em ' + o.place : '') + (o.founders ? ', por ' + o.founders : '') + '.';
        if (o.formerNames) s += ' Ao longo de sua história, também operou como ' + o.formerNames + '.';
        if (o.predecessor) s += ' Sua antecessora foi ' + o.predecessor + '.';
        if (o.defunct) s += ' A empresa encerrou suas atividades em ' + o.defunct + (o.fate ? ' (' + o.fate + ')' : '') + '.';
        if (o.successor) s += ' Foi sucedida por ' + o.successor + '.';
        return s;
      },
      operations: function (o) {
        var p = [];
        if (o.products) p.push('Entre seus principais produtos estão ' + o.products + '.');
        if (o.services) p.push('Também oferece serviços como ' + o.services + '.');
        if (o.brands) p.push('Suas marcas incluem ' + o.brands + '.');
        if (o.area) p.push('Área de atuação: ' + o.area + '.');
        return p.join(' ');
      },
      leadership: 'A empresa é dirigida por:',
      finances: function (o) {
        var s = '';
        if (o.revenue) s += 'Em ' + (o.revenueYear || 'seu último exercício') + ', a empresa registrou receita de ' + o.revenue + (o.netIncome ? ' e lucro líquido de ' + o.netIncome : '') + '.';
        if (o.marketCap) s += ' Seu valor de mercado era de ' + o.marketCap + '.';
        if (o.netWorth) s += ' Seu valor líquido foi estimado em ' + o.netWorth + '.';
        return s.trim();
      },
      structure: function (o) {
        var s = '';
        if (o.parent) s += 'A empresa é controlada por ' + o.parent + '. ';
        if (o.owner) s += 'Entre seus proprietários estão ' + o.owner + '. ';
        if (o.hasSubs) s += 'Suas principais subsidiárias e divisões são:';
        return s.trim();
      },
      tableCaption: 'Principais indicadores financeiros', colIndicator: 'Indicador', colValue: 'Valor', colYear: 'Ano',
      refAnnual: function (name, year) { return "''Relatório Anual" + (year ? ' ' + year : '') + "''. " + name + '.'; },
      catFounded: function (y) { return 'Empresas fundadas em ' + y; },
      navGroups: { subsidiaries: 'Subsidiárias', divisions: 'Divisões', brands: 'Marcas', products: 'Produtos' }
    },

    ui: {
      appName: 'Wikibox Corporate Emulator',
      tagline: 'Editor visual de infoboxes e páginas wiki de empresas',
      examples: 'Exemplos', exampleLoad: 'Carregar exemplo…',
      exGroups: { own: 'Exemplos originais (fictícios)', fan: 'Inspirados em franquias (fan-made)' },
      newBlank: 'Novo', saveLoad: 'Salvar / Carregar', editor: 'Editor',
      editorTabs: { company: 'Empresa', page: 'Página', boxes: 'Caixas', notes: 'Notas', look: 'Estilo' },
      tabPreview: 'Prévia', tabWikitext: 'Wikitext', tabJson: 'JSON',
      theme: 'Tema', themeLight: 'Claro', themeDark: 'Escuro',
      viewBox: 'Infobox', viewPage: 'Página completa', zoom: 'Zoom',
      exportPng: 'PNG', exportHtml: 'HTML', scale: 'Escala',
      sections: {
        identity: 'Identificação', media: 'Logo e imagem', classification: 'Classificação', history: 'Histórico',
        location: 'Sede e atuação', people: 'Pessoas-chave', offer: 'Produtos, serviços e marcas',
        finance: 'Dados financeiros', structure: 'Estrutura, propriedade e pessoal', web: 'Website, slogan e notas',
        custom: 'Campos personalizados da infobox', labels: 'Rótulos e visibilidade', appearance: 'Aparência da infobox',
        pageSite: 'Site e cabeçalho', pageArticle: 'Título e introdução', pageSections: 'Seções', pageFooter: 'Categorias e rodapé',
        boxes: 'Caixas adicionais', notes: 'Notas e referências'
      },
      f: {
        name: 'Nome oficial', nativeName: 'Nome nativo', nativeNameLang: 'Código do idioma', romanizedName: 'Nome romanizado',
        formerName: 'Nome(s) anterior(es)', tradeName: 'Nome comercial', logo: 'Logo', logoCaption: 'Legenda do logo',
        image: 'Imagem secundária (ex.: fachada da sede)', imageCaption: 'Legenda da imagem', type: 'Tipo',
        typeCustom: 'Tipo personalizado', typeLinked: 'Exibir o tipo como link', tradedAs: 'Cotação (bolsas / tickers)',
        isin: 'ISIN', industry: 'Indústria / setor', predecessor: 'Antecessora', founded: 'Fundação', founders: 'Fundadores',
        defunct: 'Encerramento (se extinta)', fate: 'Destino', successor: 'Sucessora', hqCity: 'Cidade da sede',
        hqCountry: 'País da sede', numLocations: 'Nº de locais / unidades', areaServed: 'Área(s) servida(s)',
        keyPeople: 'Pessoas-chave', products: 'Produtos', brands: 'Marcas', production: 'Produção', services: 'Serviços',
        revenue: 'Receita', operatingIncome: 'Lucro operacional', ebitda: 'EBITDA', netIncome: 'Lucro líquido',
        marketCap: 'Valor de mercado (market cap)', netWorth: 'Valor líquido / avaliação (net worth)', aum: 'Ativos sob gestão (AUM)',
        assets: 'Ativos totais', equity: 'Patrimônio líquido (total equity)', owner: 'Proprietário(s) / acionistas', members: 'Membros',
        employees: 'Nº de funcionários', parent: 'Empresa-mãe / controladora', divisions: 'Divisões',
        subsidiaries: 'Subsidiárias / empresas do grupo', slogan: 'Slogan / lema', website: 'Website oficial', footnotes: 'Notas da infobox'
      },
      ph: { name: 'Ex.: Pantheon Industries Corp', nativeNameLang: 'ja, zh, ru…', list: 'Novo item', city: '[[São Paulo]]', country: 'Brasil', website: 'https://exemplo.com', money: 'R$ 1,2 bilhão', number: '12.500' },
      date: 'Data', dateHint: 'AAAA, AAAA-MM ou AAAA-MM-DD (formatada automaticamente) ou texto livre.',
      place: 'Local', showAge: 'Mostrar tempo decorrido', value: 'Valor', year: 'Ano', trend: 'Tendência',
      trends: { none: 'Nenhuma', increase: '▲ Aumento', decrease: '▼ Queda', steady: '■ Estável' },
      personName: 'Nome', personRole: 'Cargo',
      imgUrl: 'URL da imagem', imgUpload: 'Enviar arquivo', imgRemove: 'Remover', imgWidth: 'Largura (px)', imgAlt: 'Texto alternativo',
      imgFile: 'Nome do arquivo (wikitext)', imgNone: 'Sem imagem',
      add: 'Adicionar', addPerson: 'Adicionar pessoa', addRow: 'Linha', addHeader: 'Cabeçalho', addFull: 'Texto livre',
      moveUp: 'Subir', moveDown: 'Descer', remove: 'Remover', hide: 'Ocultar',
      kinds: { row: 'Rótulo + valor', header: 'Cabeçalho de seção', full: 'Texto em largura total' },
      customLabel: 'Rótulo', customValue: 'Valor (cada linha vira um item de lista)', customAfter: 'Posição',
      posTop: 'Logo após as imagens', posAfter: 'Depois de: ', posEnd: 'No final da caixa',
      customEmpty: 'Nenhum campo personalizado. Use os botões abaixo para adicionar linhas, cabeçalhos de seção ou texto livre.',
      labelsHint: 'Deixe em branco para usar o rótulo padrão. Marque "Ocultar" para tirar uma linha da caixa sem apagar os dados.',
      resetLabels: 'Restaurar rótulos padrão',
      boxLang: 'Idioma da caixa e da página', width: 'Largura (em)', fontScale: 'Tamanho da fonte (%)', float: 'Alinhamento',
      floats: { right: 'À direita', left: 'À esquerda', none: 'Centralizada' },
      titleBg: 'Fundo do título', titleColor: 'Cor do texto do título', headerBg: 'Fundo dos cabeçalhos de seção',
      dateFormat: 'Formato de data (inglês)', dmy: '1 April 2001', mdy: 'April 1, 2001', clear: 'Limpar',
      markupHint: "Formatação: [[Página]] ou [[Página|texto]], [https://site.com texto], '''negrito''', ''itálico'', <br>. Notas de rodapé: <ref>fonte</ref>, {{ref|chave}} ou {{efn|nota}}.",
      pageHint: 'Separe parágrafos com uma linha em branco. Linhas iniciadas por * ou # viram listas. Notas: <ref>fonte</ref>, <ref name="x"/>, {{ref|chave}} (da aba Notas) e {{efn|nota explicativa}}.',
      page: {
        site: 'Nome do site', tagline: 'Slogan do site', title: 'Título do artigo', titleHint: 'Em branco = nome da empresa',
        from: 'Linha de origem', fromHint: 'Use {site} para o nome do site. Em branco = padrão.',
        hatnote: 'Nota de topo (texto em itálico acima do artigo)', lead: 'Introdução',
        toc: 'Mostrar sumário', mainBox: 'Mostrar a infobox principal', secTitle: 'Título da seção', secBody: 'Texto da seção',
        level: 'Nível', level2: 'Seção (==)', level3: 'Subseção (===)', addSection: 'Adicionar seção',
        sectionsEmpty: 'Nenhuma seção ainda.', categories: 'Categorias', lastEdited: 'Última edição (texto livre; em branco = hoje)',
        footer: 'Texto do rodapé', generate: 'Gerar página a partir dos dados',
        confirmGenerate: 'Substituir o conteúdo da página (introdução, seções, caixas geradas, categorias e referências) por um texto gerado a partir dos dados da empresa?'
      },
      boxes: {
        hint: 'As caixas aparecem na seção escolhida. Avisos ficam no topo da seção, caixas flutuantes ao lado do texto, tabelas depois do texto e caixas de navegação no fim do artigo.',
        empty: 'Nenhuma caixa adicional.', add: 'Adicionar caixa', where: 'Posição', whereLead: 'Introdução',
        whereBottom: 'Fim do artigo',
        kinds: { infobox: 'Infobox adicional', message: 'Caixa de aviso', quote: 'Citação em destaque', image: 'Imagem com legenda', table: 'Tabela', navbox: 'Caixa de navegação' },
        title: 'Título', align: 'Alinhamento', width: 'Largura (em)', text: 'Texto', author: 'Autor / fonte', caption: 'Legenda',
        style: 'Estilo', styles: { notice: 'Aviso', content: 'Conteúdo', style: 'Estilo', delete: 'Eliminação', move: 'Mover', protection: 'Proteção' },
        tableData: 'Dados — uma linha da tabela por linha, colunas separadas por | (primeira linha = cabeçalho)',
        navGroups: 'Grupos — um por linha: Rótulo: item 1; item 2; item 3',
        rows: 'Linhas', image: 'Imagem'
      },
      notes: {
        hint: 'Toda nota listada aqui aparece nas seções Notas/Referências no fim da página. Cite-a em qualquer lugar (texto, infobox, caixas) com o código mostrado. Também é possível escrever <ref>texto</ref> ou {{efn|texto}} direto no texto.',
        empty: 'Nenhuma nota ainda.', key: 'Chave', group: 'Tipo', groups: { ref: 'Referência [1]', note: 'Nota [a]' },
        text: 'Texto', add: 'Adicionar nota', refsTitle: 'Título da seção de referências', notesTitle: 'Título da seção de notas',
        cols: 'Colunas', showUncited: 'Listar notas que não foram citadas', use: 'Citar com:'
      },
      logo: {"open": "Criar logo", "title": "Criador de logos", "text": "Texto", "emblem": "Símbolo", "colors": "Cores", "layoutT": "Layout", "name": "Nome", "tagline": "Slogan", "font": "Fonte", "bold": "Negrito", "upper": "Maiúsculas", "spacing": "Espaçamento das letras", "taglineSpacing": "Espaçamento do slogan", "taglineSize": "Tamanho do slogan (%)", "glyph": "Símbolo", "letters": "Letras do monograma", "container": "Forma", "filled": "Preenchida", "outline": "Contorno", "glyphScale": "Tamanho do símbolo dentro da forma (%)", "primary": "Cor principal", "secondary": "Cor do símbolo", "nameColor": "Cor do nome", "taglineColor": "Cor do slogan", "background": "Fundo", "transparent": "Transparente", "layouts": {"horizontal": "Lado a lado", "stacked": "Empilhado", "emblem": "Só o símbolo", "text": "Só o texto"}, "random": "Surpreenda-me", "apply": "Usar esta logo", "downloadSvg": "SVG", "downloadPng": "PNG", "cancel": "Cancelar", "hint": "Crie apenas marcas originais: não copie logotipos, símbolos ou nomes de marcas reais.", "previewOn": "Prévia em fundo claro e escuro", "applied": "Logo aplicada.", "edit": "Editar logo"},
      wtFlavor: 'Modelo', wtCompany: '{{Infobox company}}', wtGeneric: '{{Infobox}} genérico (campos e rótulos personalizados)',
      wtArticle: 'Artigo completo (wikitext da página)',
      wtNote: 'Os nomes de parâmetros seguem os modelos em inglês. Imagens enviadas não entram no wikitext: informe o nome do arquivo no campo correspondente.',
      copy: 'Copiar', download: 'Baixar', copied: 'Copiado para a área de transferência.',
      applyJson: 'Aplicar JSON', importJson: 'Importar JSON…', exportJson: 'Exportar JSON',
      jsonInvalid: 'JSON inválido.', jsonApplied: 'Configuração carregada.',
      saveTitle: 'Salvar e carregar', saveIntro: 'As configurações ficam guardadas apenas neste navegador. Para levar a outro computador, use Exportar/Importar JSON.',
      slotName: 'Nome da configuração', save: 'Salvar', saved: 'Configuração salva no navegador.', load: 'Carregar', del: 'Excluir',
      noSlots: 'Nenhuma configuração salva ainda.', close: 'Fechar',
      confirmNew: 'Começar do zero? Alterações não salvas serão perdidas.', confirmPreset: 'Carregar este exemplo? Alterações não salvas serão perdidas.',
      confirmDelete: 'Excluir este item?', confirmOverwrite: 'Já existe uma configuração com esse nome. Substituir?',
      storageFull: 'Não foi possível salvar: o armazenamento do navegador está cheio (imagens grandes ocupam muito espaço). Use "Exportar JSON".',
      pngFail: 'Não foi possível gerar o PNG.', pngCors: 'Aviso: imagens de outros sites sem permissão CORS podem não aparecer no PNG. Prefira enviar o arquivo.',
      pngDone: 'PNG gerado.', htmlDone: 'Página HTML exportada.', imgTooBig: 'Imagem grande: ela pode não caber no salvamento automático do navegador.',
      autosave: 'Salvamento automático ativo', footer: 'Powered by Patheon Team',
      disclaimer: 'Projeto independente e não oficial, sem afiliação com qualquer enciclopédia on-line ou fundação.'
    }
  };
})();
