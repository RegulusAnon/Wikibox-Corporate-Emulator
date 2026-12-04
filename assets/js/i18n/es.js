/*! Wikibox Corporate Emulator — Español. Powered by Patheon Team */
(function () {
  'use strict';
  var I = window.WCE_I18N = window.WCE_I18N || {};
  var M = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  I.es = {
    name: 'Español',
    locale: 'es-ES',
    conj: 'y',
    inWord: 'en',
    date: function (p) {
      if (p.d) return p.d + ' de ' + M[p.m - 1] + ' de ' + p.y;
      if (p.m) return M[p.m - 1] + ' de ' + p.y;
      return String(p.y);
    },
    age: function (a) { return a < 1 ? ' (menos de un año)' : ' (' + a + '&nbsp;año' + (a === 1 ? '' : 's') + ')'; },

    box: {
      formerName: ['Nombre anterior', 'Nombres anteriores'], tradeName: 'Nombre comercial', type: 'Tipo', tradedAs: 'Cotización',
      isin: 'ISIN', industry: 'Industria', predecessor: ['Predecesora', 'Predecesoras'], founded: 'Fundación',
      founders: ['Fundador', 'Fundadores'], defunct: 'Disolución', fate: 'Destino', successor: ['Sucesora', 'Sucesoras'],
      hq: 'Sede', numLocations: 'N.º de establecimientos', areaServed: 'Área de operación', keyPeople: 'Personas clave',
      products: 'Productos', brands: 'Marcas', production: 'Producción', services: 'Servicios', revenue: 'Ingresos',
      operatingIncome: 'Resultado de explotación', ebitda: 'EBITDA', netIncome: 'Beneficio neto',
      marketCap: 'Capitalización bursátil', netWorth: 'Valor neto', aum: 'Activos gestionados', assets: 'Activos totales',
      equity: 'Patrimonio neto', owner: ['Propietario', 'Propietarios'], members: 'Miembros', employees: 'Empleados',
      parent: 'Empresa matriz', divisions: ['División', 'Divisiones'], subsidiaries: ['Filial', 'Filiales'],
      slogan: 'Eslogan', website: 'Sitio web', footnotes: 'Notas / referencias'
    },
    types: {
      public: ['Empresa cotizada', 'Empresa cotizada'], private: ['Empresa privada', 'Empresa privada'],
      holding: ['Holding', 'Sociedad de cartera'], subsidiary: ['Filial', 'Filial'], conglomerate: ['Conglomerado', 'Conglomerado'],
      startup: ['Startup', 'Empresa emergente'], stateOwned: ['Empresa estatal', 'Empresa estatal'],
      mixed: ['Empresa mixta', 'Empresa mixta'], cooperative: ['Cooperativa', 'Cooperativa'],
      jointVenture: ['Empresa conjunta', 'Empresa conjunta'], partnership: ['Sociedad colectiva', 'Sociedad colectiva'],
      division: ['División', 'División (empresa)'], nonprofit: ['Organización sin ánimo de lucro', 'Organización sin ánimo de lucro'],
      ngo: ['Organización no gubernamental', 'Organización no gubernamental'], custom: ['Personalizado…', '']
    },

    page: {
      site: 'Corpopedia', tagline: 'La enciclopedia corporativa libre',
      from: 'De {site}, la enciclopedia libre', contents: 'Contenido', top: '(Inicio)',
      article: 'Artículo', talk: 'Discusión', read: 'Leer', edit: 'Editar', history: 'Ver historial', search: 'Buscar en {site}',
      lastEdited: 'Esta página se editó por última vez el {date}.',
      footer: 'El texto está disponible bajo una licencia libre; pueden aplicarse cláusulas adicionales. Página simulada creada con Wikibox Corporate Emulator.',
      categories: 'Categorías', notes: 'Notas', refs: 'Referencias', missingRef: 'referencia ausente'
    },

    gen: {
      sec: { history: 'Historia', operations: 'Actividades', leadership: 'Dirección', finances: 'Finanzas', structure: 'Estructura corporativa' },
      lead: function (o) {
        var s = "'''" + o.name + "'''" + (o.trade && o.trade !== o.name ? " (también conocida como '''" + o.trade + "''')" : '') +
          ' es una empresa' + (o.industry ? ' que opera en los sectores de ' + o.industry : '') + (o.hq ? ', con sede en ' + o.hq : '') + '.';
        if (o.when || o.founders) s += ' Fue fundada' + (o.when ? ' en ' + o.when : '') + (o.founders ? ' por ' + o.founders : '') + '.';
        if (o.employees) s += ' En ' + (o.employeesYear || 'su último recuento') + ' contaba con ' + o.employees + ' empleados.';
        return s;
      },
      history: function (o) {
        var s = 'La empresa fue fundada' + (o.when ? ' en ' + o.when : '') + (o.place ? ', en ' + o.place : '') + (o.founders ? ', por ' + o.founders : '') + '.';
        if (o.formerNames) s += ' A lo largo de su historia también operó como ' + o.formerNames + '.';
        if (o.predecessor) s += ' Su predecesora fue ' + o.predecessor + '.';
        if (o.defunct) s += ' La empresa cesó sus actividades en ' + o.defunct + (o.fate ? ' (' + o.fate + ')' : '') + '.';
        if (o.successor) s += ' Le sucedió ' + o.successor + '.';
        return s;
      },
      operations: function (o) {
        var p = [];
        if (o.products) p.push('Entre sus principales productos se encuentran ' + o.products + '.');
        if (o.services) p.push('También ofrece servicios como ' + o.services + '.');
        if (o.brands) p.push('Sus marcas incluyen ' + o.brands + '.');
        if (o.area) p.push('Área de operación: ' + o.area + '.');
        return p.join(' ');
      },
      leadership: 'La empresa está dirigida por:',
      finances: function (o) {
        var s = '';
        if (o.revenue) s += 'En ' + (o.revenueYear || 'su último ejercicio') + ', la empresa registró ingresos de ' + o.revenue + (o.netIncome ? ' y un beneficio neto de ' + o.netIncome : '') + '.';
        if (o.marketCap) s += ' Su capitalización bursátil era de ' + o.marketCap + '.';
        if (o.netWorth) s += ' Su valor neto se estimó en ' + o.netWorth + '.';
        return s.trim();
      },
      structure: function (o) {
        var s = '';
        if (o.parent) s += 'La empresa es filial de ' + o.parent + '. ';
        if (o.owner) s += 'Entre sus propietarios figuran ' + o.owner + '. ';
        if (o.hasSubs) s += 'Sus principales filiales y divisiones son:';
        return s.trim();
      },
      tableCaption: 'Principales cifras financieras', colIndicator: 'Indicador', colValue: 'Valor', colYear: 'Año',
      refAnnual: function (name, year) { return "''Informe anual" + (year ? ' ' + year : '') + "''. " + name + '.'; },
      catFounded: function (y) { return 'Empresas fundadas en ' + y; },
      navGroups: { subsidiaries: 'Filiales', divisions: 'Divisiones', brands: 'Marcas', products: 'Productos' }
    },

    ui: {
      appName: 'Wikibox Corporate Emulator',
      tagline: 'Editor visual de fichas y páginas wiki de empresas',
      examples: 'Ejemplos', exampleLoad: 'Cargar ejemplo…',
      exGroups: { own: 'Ejemplos originales (ficticios)', fan: 'Inspirados en franquicias (fan-made)' },
      newBlank: 'Nuevo', saveLoad: 'Guardar / Cargar', editor: 'Editor',
      editorTabs: { company: 'Empresa', page: 'Página', boxes: 'Cajas', notes: 'Notas', look: 'Estilo' },
      tabPreview: 'Vista previa', tabWikitext: 'Wikitexto', tabJson: 'JSON',
      theme: 'Tema', themeLight: 'Claro', themeDark: 'Oscuro',
      viewBox: 'Ficha', viewPage: 'Página completa', zoom: 'Zoom',
      exportPng: 'PNG', exportHtml: 'HTML', scale: 'Escala',
      sections: {
        identity: 'Identificación', media: 'Logo e imagen', classification: 'Clasificación', history: 'Historia',
        location: 'Sede y alcance', people: 'Personas clave', offer: 'Productos, servicios y marcas',
        finance: 'Datos financieros', structure: 'Estructura, propiedad y plantilla', web: 'Sitio web, eslogan y notas',
        custom: 'Campos personalizados de la ficha', labels: 'Etiquetas y visibilidad', appearance: 'Apariencia de la ficha',
        pageSite: 'Sitio y cabecera', pageArticle: 'Título e introducción', pageSections: 'Secciones', pageFooter: 'Categorías y pie de página',
        boxes: 'Cajas adicionales', notes: 'Notas y referencias'
      },
      f: {
        name: 'Nombre oficial', nativeName: 'Nombre nativo', nativeNameLang: 'Código de idioma', romanizedName: 'Nombre romanizado',
        formerName: 'Nombre(s) anterior(es)', tradeName: 'Nombre comercial', logo: 'Logo', logoCaption: 'Pie del logo',
        image: 'Imagen secundaria (p. ej. la sede)', imageCaption: 'Pie de imagen', type: 'Tipo',
        typeCustom: 'Tipo personalizado', typeLinked: 'Mostrar el tipo como enlace', tradedAs: 'Cotización (bolsas / tickers)',
        isin: 'ISIN', industry: 'Industria / sector', predecessor: 'Predecesora', founded: 'Fundación', founders: 'Fundadores',
        defunct: 'Disolución (si existe)', fate: 'Destino', successor: 'Sucesora', hqCity: 'Ciudad de la sede',
        hqCountry: 'País de la sede', numLocations: 'N.º de establecimientos', areaServed: 'Área(s) de operación',
        keyPeople: 'Personas clave', products: 'Productos', brands: 'Marcas', production: 'Producción', services: 'Servicios',
        revenue: 'Ingresos', operatingIncome: 'Resultado de explotación', ebitda: 'EBITDA', netIncome: 'Beneficio neto',
        marketCap: 'Capitalización bursátil (market cap)', netWorth: 'Valor neto / valoración (net worth)', aum: 'Activos gestionados (AUM)',
        assets: 'Activos totales', equity: 'Patrimonio neto (total equity)', owner: 'Propietario(s) / accionistas', members: 'Miembros',
        employees: 'N.º de empleados', parent: 'Empresa matriz', divisions: 'Divisiones',
        subsidiaries: 'Filiales / empresas del grupo', slogan: 'Eslogan / lema', website: 'Sitio web oficial', footnotes: 'Notas de la ficha'
      },
      ph: { name: 'P. ej. Pantheon Industries Corp', nativeNameLang: 'ja, zh, ru…', list: 'Nuevo elemento', city: '[[Madrid]]', country: 'España', website: 'https://ejemplo.com', money: '1200 millones de €', number: '12 500' },
      date: 'Fecha', dateHint: 'AAAA, AAAA-MM o AAAA-MM-DD (se formatea automáticamente) o texto libre.',
      place: 'Lugar', showAge: 'Mostrar tiempo transcurrido', value: 'Valor', year: 'Año', trend: 'Tendencia',
      trends: { none: 'Ninguna', increase: '▲ Aumento', decrease: '▼ Descenso', steady: '■ Estable' },
      personName: 'Nombre', personRole: 'Cargo',
      imgUrl: 'URL de la imagen', imgUpload: 'Subir archivo', imgRemove: 'Quitar', imgWidth: 'Ancho (px)', imgAlt: 'Texto alternativo',
      imgFile: 'Nombre de archivo (wikitexto)', imgNone: 'Sin imagen',
      add: 'Añadir', addPerson: 'Añadir persona', addRow: 'Fila', addHeader: 'Encabezado', addFull: 'Texto libre',
      moveUp: 'Subir', moveDown: 'Bajar', remove: 'Quitar', hide: 'Ocultar',
      kinds: { row: 'Etiqueta + valor', header: 'Encabezado de sección', full: 'Texto a ancho completo' },
      customLabel: 'Etiqueta', customValue: 'Valor (cada línea se convierte en un elemento de lista)', customAfter: 'Posición',
      posTop: 'Justo después de las imágenes', posAfter: 'Después de: ', posEnd: 'Al final de la ficha',
      customEmpty: 'Aún no hay campos personalizados. Usa los botones de abajo para añadir filas, encabezados o texto libre.',
      labelsHint: 'Déjalo en blanco para usar la etiqueta predeterminada. Marca "Ocultar" para quitar una fila de la ficha sin borrar sus datos.',
      resetLabels: 'Restaurar etiquetas predeterminadas',
      boxLang: 'Idioma de la ficha y de la página', width: 'Ancho (em)', fontScale: 'Tamaño de letra (%)', float: 'Alineación',
      floats: { right: 'Derecha', left: 'Izquierda', none: 'Centrada' },
      titleBg: 'Fondo del título', titleColor: 'Color del texto del título', headerBg: 'Fondo de los encabezados',
      dateFormat: 'Formato de fecha (inglés)', dmy: '1 April 2001', mdy: 'April 1, 2001', clear: 'Borrar',
      markupHint: "Formato: [[Página]] o [[Página|texto]], [https://sitio.com texto], '''negrita''', ''cursiva'', <br>. Notas al pie: <ref>fuente</ref>, {{ref|clave}} o {{efn|nota}}.",
      pageHint: 'Separa los párrafos con una línea en blanco. Las líneas que empiezan por * o # se convierten en listas. Notas: <ref>fuente</ref>, <ref name="x"/>, {{ref|clave}} (de la pestaña Notas) y {{efn|nota aclaratoria}}.',
      page: {
        site: 'Nombre del sitio', tagline: 'Lema del sitio', title: 'Título del artículo', titleHint: 'En blanco = nombre de la empresa',
        from: 'Línea de origen', fromHint: 'Usa {site} para el nombre del sitio. En blanco = predeterminado.',
        hatnote: 'Nota de cabecera (texto en cursiva sobre el artículo)', lead: 'Introducción',
        toc: 'Mostrar índice', mainBox: 'Mostrar la ficha principal', secTitle: 'Título de la sección', secBody: 'Texto de la sección',
        level: 'Nivel', level2: 'Sección (==)', level3: 'Subsección (===)', addSection: 'Añadir sección',
        sectionsEmpty: 'Aún no hay secciones.', categories: 'Categorías', lastEdited: 'Última edición (texto libre; en blanco = hoy)',
        footer: 'Texto del pie de página', generate: 'Generar página a partir de los datos',
        confirmGenerate: '¿Reemplazar el contenido de la página (introducción, secciones, cajas generadas, categorías y referencias) por un texto generado a partir de los datos de la empresa?'
      },
      boxes: {
        hint: 'Las cajas aparecen en la sección elegida. Los avisos van arriba de la sección, las cajas flotantes junto al texto, las tablas después del texto y las cajas de navegación al final del artículo.',
        empty: 'Aún no hay cajas adicionales.', add: 'Añadir caja', where: 'Posición', whereLead: 'Introducción',
        whereBottom: 'Final del artículo',
        kinds: { infobox: 'Ficha adicional', message: 'Caja de aviso', quote: 'Cita destacada', image: 'Imagen con pie', table: 'Tabla', navbox: 'Caja de navegación' },
        title: 'Título', align: 'Alineación', width: 'Ancho (em)', text: 'Texto', author: 'Autor / fuente', caption: 'Pie',
        style: 'Estilo', styles: { notice: 'Aviso', content: 'Contenido', style: 'Estilo', delete: 'Borrado', move: 'Traslado', protection: 'Protección' },
        tableData: 'Datos — una fila de la tabla por línea, columnas separadas por | (la primera línea es el encabezado)',
        navGroups: 'Grupos — uno por línea: Etiqueta: elemento 1; elemento 2; elemento 3',
        rows: 'Filas', image: 'Imagen'
      },
      notes: {
        hint: 'Cada nota de esta lista aparece en las secciones Notas/Referencias al final de la página. Cítala en cualquier lugar (texto, ficha, cajas) con el código indicado. También puedes escribir <ref>texto</ref> o {{efn|texto}} directamente.',
        empty: 'Aún no hay notas.', key: 'Clave', group: 'Tipo', groups: { ref: 'Referencia [1]', note: 'Nota [a]' },
        text: 'Texto', add: 'Añadir nota', refsTitle: 'Título de la sección de referencias', notesTitle: 'Título de la sección de notas',
        cols: 'Columnas', showUncited: 'Listar notas no citadas', use: 'Citar con:'
      },
      logo: {"open": "Crear logo", "title": "Creador de logos", "text": "Texto", "emblem": "Símbolo", "colors": "Colores", "layoutT": "Disposición", "name": "Nombre", "tagline": "Eslogan", "font": "Fuente", "bold": "Negrita", "upper": "Mayúsculas", "spacing": "Espaciado de letras", "taglineSpacing": "Espaciado del eslogan", "taglineSize": "Tamaño del eslogan (%)", "glyph": "Símbolo", "letters": "Letras del monograma", "container": "Forma", "filled": "Relleno", "outline": "Contorno", "glyphScale": "Tamaño del símbolo dentro de la forma (%)", "primary": "Color principal", "secondary": "Color del símbolo", "nameColor": "Color del nombre", "taglineColor": "Color del eslogan", "background": "Fondo", "transparent": "Transparente", "layouts": {"horizontal": "En línea", "stacked": "Apilado", "emblem": "Solo símbolo", "text": "Solo texto"}, "random": "Sorpréndeme", "apply": "Usar este logo", "downloadSvg": "SVG", "downloadPng": "PNG", "cancel": "Cancelar", "hint": "Crea solo marcas originales: no copies logotipos, símbolos ni nombres de marcas reales.", "previewOn": "Vista previa sobre fondo claro y oscuro", "applied": "Logo aplicado.", "edit": "Editar logo"},
      wtFlavor: 'Plantilla', wtCompany: '{{Infobox company}}', wtGeneric: '{{Infobox}} genérico (campos y etiquetas personalizados)',
      wtArticle: 'Artículo completo (wikitexto de la página)',
      wtNote: 'Los nombres de parámetros siguen las plantillas en inglés. Las imágenes subidas no forman parte del wikitexto: indica el nombre del archivo en su campo.',
      copy: 'Copiar', download: 'Descargar', copied: 'Copiado al portapapeles.',
      applyJson: 'Aplicar JSON', importJson: 'Importar JSON…', exportJson: 'Exportar JSON',
      jsonInvalid: 'JSON no válido.', jsonApplied: 'Configuración cargada.',
      saveTitle: 'Guardar y cargar', saveIntro: 'Las configuraciones se guardan solo en este navegador. Para llevarlas a otro equipo, usa Exportar/Importar JSON.',
      slotName: 'Nombre de la configuración', save: 'Guardar', saved: 'Configuración guardada en el navegador.', load: 'Cargar', del: 'Eliminar',
      noSlots: 'Aún no hay configuraciones guardadas.', close: 'Cerrar',
      confirmNew: '¿Empezar desde cero? Se perderán los cambios no guardados.', confirmPreset: '¿Cargar este ejemplo? Se perderán los cambios no guardados.',
      confirmDelete: '¿Eliminar este elemento?', confirmOverwrite: 'Ya existe una configuración con ese nombre. ¿Reemplazarla?',
      storageFull: 'No se pudo guardar: el almacenamiento del navegador está lleno (las imágenes grandes ocupan mucho). Usa "Exportar JSON".',
      pngFail: 'No se pudo generar el PNG.', pngCors: 'Aviso: las imágenes de otros sitios sin permiso CORS pueden no aparecer en el PNG. Mejor sube el archivo.',
      pngDone: 'PNG generado.', htmlDone: 'Página HTML exportada.', imgTooBig: 'Imagen grande: puede no caber en el autoguardado del navegador.',
      autosave: 'Autoguardado activo', footer: 'Powered by Patheon Team',
      disclaimer: 'Proyecto independiente y no oficial, sin afiliación con ninguna enciclopedia en línea ni fundación.'
    }
  };
})();
