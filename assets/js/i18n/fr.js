/*! Wikibox Corporate Emulator — Français. Powered by Patheon Team */
(function () {
  'use strict';
  var I = window.WCE_I18N = window.WCE_I18N || {};
  var M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  I.fr = {
    name: 'Français',
    locale: 'fr-FR',
    conj: 'et',
    inWord: 'à',
    date: function (p) {
      if (p.d) return (p.d === 1 ? '1er' : p.d) + ' ' + M[p.m - 1] + ' ' + p.y;
      if (p.m) return M[p.m - 1] + ' ' + p.y;
      return String(p.y);
    },
    age: function (a) { return a < 1 ? ' (moins d’un an)' : ' (' + a + '&nbsp;an' + (a === 1 ? '' : 's') + ')'; },

    box: {
      formerName: ['Ancien nom', 'Anciens noms'], tradeName: 'Nom commercial', type: 'Forme juridique', tradedAs: 'Cotation',
      isin: 'ISIN', industry: 'Secteur d’activité', predecessor: ['Prédécesseur', 'Prédécesseurs'], founded: 'Fondation',
      founders: ['Fondateur', 'Fondateurs'], defunct: 'Disparition', fate: 'Devenir', successor: ['Successeur', 'Successeurs'],
      hq: 'Siège', numLocations: 'Nombre d’implantations', areaServed: 'Zone desservie', keyPeople: 'Personnes clés',
      products: 'Produits', brands: 'Marques', production: 'Production', services: 'Services', revenue: 'Chiffre d’affaires',
      operatingIncome: 'Résultat d’exploitation', ebitda: 'EBITDA', netIncome: 'Résultat net',
      marketCap: 'Capitalisation boursière', netWorth: 'Valeur nette', aum: 'Actifs sous gestion', assets: 'Total de l’actif',
      equity: 'Capitaux propres', owner: ['Propriétaire', 'Propriétaires'], members: 'Membres', employees: 'Effectif',
      parent: 'Société mère', divisions: ['Division', 'Divisions'], subsidiaries: ['Filiale', 'Filiales'],
      slogan: 'Slogan', website: 'Site web', footnotes: 'Notes / références'
    },
    types: {
      public: ['Société cotée', 'Société cotée en bourse'], private: ['Entreprise privée', 'Entreprise privée'],
      holding: ['Holding', 'Holding'], subsidiary: ['Filiale', 'Filiale'], conglomerate: ['Conglomérat', 'Conglomérat'],
      startup: ['Start-up', 'Start-up'], stateOwned: ['Entreprise publique', 'Entreprise publique'],
      mixed: ['Société d’économie mixte', 'Société d’économie mixte'], cooperative: ['Coopérative', 'Coopérative'],
      jointVenture: ['Coentreprise', 'Coentreprise'], partnership: ['Société de personnes', 'Société de personnes'],
      division: ['Division', 'Division (entreprise)'], nonprofit: ['Organisation à but non lucratif', 'Organisation à but non lucratif'],
      ngo: ['Organisation non gouvernementale', 'Organisation non gouvernementale'], custom: ['Personnalisé…', '']
    },

    page: {
      site: 'Corpopédie', tagline: 'L’encyclopédie libre des entreprises',
      from: 'Un article de {site}, l’encyclopédie libre.', contents: 'Sommaire', top: 'Début',
      article: 'Article', talk: 'Discussion', read: 'Lire', edit: 'Modifier', history: 'Voir l’historique', search: 'Rechercher sur {site}',
      lastEdited: 'La dernière modification de cette page a été faite le {date}.',
      footer: 'Les textes sont disponibles sous licence libre ; d’autres conditions peuvent s’appliquer. Page simulée créée avec Wikibox Corporate Emulator.',
      categories: 'Catégories', notes: 'Notes', refs: 'Références', missingRef: 'référence manquante'
    },

    gen: {
      sec: { history: 'Histoire', operations: 'Activités', leadership: 'Direction', finances: 'Données financières', structure: 'Structure du groupe' },
      lead: function (o) {
        var s = "'''" + o.name + "'''" + (o.trade && o.trade !== o.name ? " (aussi connue sous le nom de '''" + o.trade + "''')" : '') +
          ' est une entreprise' + (o.industry ? ' active dans les secteurs suivants : ' + o.industry : '') + (o.hq ? (o.industry ? '. Son siège est situé à ' : ' dont le siège est situé à ') + o.hq : '') + '.';
        if (o.when || o.founders) s += ' Elle a été fondée' + (o.when ? ' en ' + o.when : '') + (o.founders ? ' par ' + o.founders : '') + '.';
        if (o.employees) s += ' En ' + (o.employeesYear || 'date du dernier recensement') + ', elle employait ' + o.employees + ' personnes.';
        return s;
      },
      history: function (o) {
        var s = 'L’entreprise a été fondée' + (o.when ? ' en ' + o.when : '') + (o.place ? ' à ' + o.place : '') + (o.founders ? ' par ' + o.founders : '') + '.';
        if (o.formerNames) s += ' Au cours de son histoire, elle a également porté les noms ' + o.formerNames + '.';
        if (o.predecessor) s += ' Son prédécesseur était ' + o.predecessor + '.';
        if (o.defunct) s += ' L’entreprise a cessé ses activités en ' + o.defunct + (o.fate ? ' (' + o.fate + ')' : '') + '.';
        if (o.successor) s += ' Son successeur est ' + o.successor + '.';
        return s;
      },
      operations: function (o) {
        var p = [];
        if (o.products) p.push('Ses principaux produits sont ' + o.products + '.');
        if (o.services) p.push('Elle propose aussi des services tels que ' + o.services + '.');
        if (o.brands) p.push('Ses marques comprennent ' + o.brands + '.');
        if (o.area) p.push('Zone desservie : ' + o.area + '.');
        return p.join(' ');
      },
      leadership: 'L’entreprise est dirigée par :',
      finances: function (o) {
        var s = '';
        if (o.revenue) s += 'En ' + (o.revenueYear || 'dernier exercice') + ', l’entreprise a réalisé un chiffre d’affaires de ' + o.revenue + (o.netIncome ? ' pour un résultat net de ' + o.netIncome : '') + '.';
        if (o.marketCap) s += ' Sa capitalisation boursière s’élevait à ' + o.marketCap + '.';
        if (o.netWorth) s += ' Sa valeur nette était estimée à ' + o.netWorth + '.';
        return s.trim();
      },
      structure: function (o) {
        var s = '';
        if (o.parent) s += 'L’entreprise est une filiale de ' + o.parent + '. ';
        if (o.owner) s += 'Parmi ses propriétaires figurent ' + o.owner + '. ';
        if (o.hasSubs) s += 'Ses principales filiales et divisions sont :';
        return s.trim();
      },
      tableCaption: 'Principaux chiffres financiers', colIndicator: 'Indicateur', colValue: 'Valeur', colYear: 'Année',
      refAnnual: function (name, year) { return "''Rapport annuel" + (year ? ' ' + year : '') + "''. " + name + '.'; },
      catFounded: function (y) { return 'Entreprise fondée en ' + y; },
      navGroups: { subsidiaries: 'Filiales', divisions: 'Divisions', brands: 'Marques', products: 'Produits' }
    },

    ui: {
      appName: 'Wikibox Corporate Emulator',
      tagline: 'Éditeur visuel d’infobox et de pages wiki d’entreprises',
      examples: 'Exemples', exampleLoad: 'Charger un exemple…',
      exGroups: { own: 'Exemples originaux (fictifs)', fan: 'Inspirés de franchises (fan-made)' },
      newBlank: 'Nouveau', saveLoad: 'Enregistrer / Charger', editor: 'Éditeur',
      editorTabs: { company: 'Entreprise', page: 'Page', boxes: 'Boîtes', notes: 'Notes', look: 'Style' },
      tabPreview: 'Aperçu', tabWikitext: 'Wikicode', tabJson: 'JSON',
      theme: 'Thème', themeLight: 'Clair', themeDark: 'Sombre',
      viewBox: 'Infobox', viewPage: 'Page complète', zoom: 'Zoom',
      exportPng: 'PNG', exportHtml: 'HTML', scale: 'Échelle',
      sections: {
        identity: 'Identité', media: 'Logo et image', classification: 'Classification', history: 'Historique',
        location: 'Siège et rayonnement', people: 'Personnes clés', offer: 'Produits, services et marques',
        finance: 'Données financières', structure: 'Structure, actionnariat et effectif', web: 'Site web, slogan et notes',
        custom: 'Champs personnalisés de l’infobox', labels: 'Libellés et visibilité', appearance: 'Apparence de l’infobox',
        pageSite: 'Site et en-tête', pageArticle: 'Titre et introduction', pageSections: 'Sections', pageFooter: 'Catégories et pied de page',
        boxes: 'Boîtes supplémentaires', notes: 'Notes et références'
      },
      f: {
        name: 'Nom officiel', nativeName: 'Nom natif', nativeNameLang: 'Code de langue', romanizedName: 'Nom romanisé',
        formerName: 'Ancien(s) nom(s)', tradeName: 'Nom commercial', logo: 'Logo', logoCaption: 'Légende du logo',
        image: 'Image secondaire (ex. : siège)', imageCaption: 'Légende de l’image', type: 'Forme juridique',
        typeCustom: 'Type personnalisé', typeLinked: 'Afficher le type comme lien', tradedAs: 'Cotation (bourses / symboles)',
        isin: 'ISIN', industry: 'Secteur d’activité', predecessor: 'Prédécesseur', founded: 'Fondation', founders: 'Fondateurs',
        defunct: 'Disparition (le cas échéant)', fate: 'Devenir', successor: 'Successeur', hqCity: 'Ville du siège',
        hqCountry: 'Pays du siège', numLocations: 'Nombre d’implantations', areaServed: 'Zone(s) desservie(s)',
        keyPeople: 'Personnes clés', products: 'Produits', brands: 'Marques', production: 'Production', services: 'Services',
        revenue: 'Chiffre d’affaires', operatingIncome: 'Résultat d’exploitation', ebitda: 'EBITDA', netIncome: 'Résultat net',
        marketCap: 'Capitalisation boursière (market cap)', netWorth: 'Valeur nette / valorisation (net worth)', aum: 'Actifs sous gestion (AUM)',
        assets: 'Total de l’actif', equity: 'Capitaux propres (total equity)', owner: 'Propriétaire(s) / actionnaires', members: 'Membres',
        employees: 'Effectif', parent: 'Société mère', divisions: 'Divisions',
        subsidiaries: 'Filiales / sociétés du groupe', slogan: 'Slogan / devise', website: 'Site web officiel', footnotes: 'Notes de l’infobox'
      },
      ph: { name: 'Ex. : Pantheon Industries Corp', nativeNameLang: 'ja, zh, ru…', list: 'Nouvel élément', city: '[[Paris]]', country: 'France', website: 'https://exemple.fr', money: '1,2 milliard €', number: '12 500' },
      date: 'Date', dateHint: 'AAAA, AAAA-MM ou AAAA-MM-JJ (mise en forme automatique) ou texte libre.',
      place: 'Lieu', showAge: 'Afficher l’ancienneté', value: 'Valeur', year: 'Année', trend: 'Tendance',
      trends: { none: 'Aucune', increase: '▲ Hausse', decrease: '▼ Baisse', steady: '■ Stable' },
      personName: 'Nom', personRole: 'Fonction',
      imgUrl: 'URL de l’image', imgUpload: 'Téléverser', imgRemove: 'Retirer', imgWidth: 'Largeur (px)', imgAlt: 'Texte alternatif',
      imgFile: 'Nom du fichier (wikicode)', imgNone: 'Aucune image',
      add: 'Ajouter', addPerson: 'Ajouter une personne', addRow: 'Ligne', addHeader: 'En-tête', addFull: 'Texte libre',
      moveUp: 'Monter', moveDown: 'Descendre', remove: 'Retirer', hide: 'Masquer',
      kinds: { row: 'Libellé + valeur', header: 'En-tête de section', full: 'Texte pleine largeur' },
      customLabel: 'Libellé', customValue: 'Valeur (chaque ligne devient un élément de liste)', customAfter: 'Position',
      posTop: 'Juste après les images', posAfter: 'Après : ', posEnd: 'À la fin de l’infobox',
      customEmpty: 'Aucun champ personnalisé. Utilisez les boutons ci-dessous pour ajouter des lignes, des en-têtes ou du texte libre.',
      labelsHint: 'Laissez vide pour utiliser le libellé par défaut. Cochez « Masquer » pour retirer une ligne sans effacer ses données.',
      resetLabels: 'Rétablir les libellés par défaut',
      boxLang: 'Langue de l’infobox et de la page', width: 'Largeur (em)', fontScale: 'Taille du texte (%)', float: 'Alignement',
      floats: { right: 'À droite', left: 'À gauche', none: 'Centrée' },
      titleBg: 'Fond du titre', titleColor: 'Couleur du titre', headerBg: 'Fond des en-têtes de section',
      dateFormat: 'Format de date (anglais)', dmy: '1 April 2001', mdy: 'April 1, 2001', clear: 'Effacer',
      markupHint: "Syntaxe : [[Page]] ou [[Page|texte]], [https://site.fr texte], '''gras''', ''italique'', <br>. Notes : <ref>source</ref>, {{ref|clé}} ou {{efn|note}}.",
      pageHint: 'Séparez les paragraphes par une ligne vide. Les lignes commençant par * ou # deviennent des listes. Notes : <ref>source</ref>, <ref name="x"/>, {{ref|clé}} (onglet Notes) et {{efn|note explicative}}.',
      page: {
        site: 'Nom du site', tagline: 'Devise du site', title: 'Titre de l’article', titleHint: 'Vide = nom de l’entreprise',
        from: 'Ligne d’origine', fromHint: 'Utilisez {site} pour le nom du site. Vide = valeur par défaut.',
        hatnote: 'Bandeau d’homonymie (texte en italique au-dessus de l’article)', lead: 'Introduction (résumé)',
        toc: 'Afficher le sommaire', mainBox: 'Afficher l’infobox principale', secTitle: 'Titre de la section', secBody: 'Texte de la section',
        level: 'Niveau', level2: 'Section (==)', level3: 'Sous-section (===)', addSection: 'Ajouter une section',
        sectionsEmpty: 'Aucune section pour l’instant.', categories: 'Catégories', lastEdited: 'Dernière modification (texte libre ; vide = aujourd’hui)',
        footer: 'Texte du pied de page', generate: 'Générer la page à partir des données',
        confirmGenerate: 'Remplacer le contenu de la page (introduction, sections, boîtes générées, catégories et références) par un texte généré à partir des données de l’entreprise ?'
      },
      boxes: {
        hint: 'Les boîtes s’affichent dans la section choisie : bandeaux en haut de la section, boîtes flottantes à côté du texte, tableaux après le texte et boîtes de navigation en bas de l’article.',
        empty: 'Aucune boîte supplémentaire.', add: 'Ajouter une boîte', where: 'Position', whereLead: 'Introduction',
        whereBottom: 'Bas de l’article',
        kinds: { infobox: 'Infobox supplémentaire', message: 'Bandeau', quote: 'Citation mise en avant', image: 'Image légendée', table: 'Tableau', navbox: 'Boîte de navigation' },
        title: 'Titre', align: 'Alignement', width: 'Largeur (em)', text: 'Texte', author: 'Auteur / source', caption: 'Légende',
        style: 'Style', styles: { notice: 'Information', content: 'Contenu', style: 'Style', delete: 'Suppression', move: 'Renommage', protection: 'Protection' },
        tableData: 'Données — une ligne du tableau par ligne, colonnes séparées par | (la première ligne est l’en-tête)',
        navGroups: 'Groupes — un par ligne : Libellé : élément 1; élément 2; élément 3',
        rows: 'Lignes', image: 'Image'
      },
      notes: {
        hint: 'Chaque note listée ici apparaît dans les sections Notes/Références en bas de page. Citez-la n’importe où (texte, infobox, boîtes) avec le code indiqué. Vous pouvez aussi écrire <ref>texte</ref> ou {{efn|texte}} directement.',
        empty: 'Aucune note pour l’instant.', key: 'Clé', group: 'Type', groups: { ref: 'Référence [1]', note: 'Note [a]' },
        text: 'Texte', add: 'Ajouter une note', refsTitle: 'Titre de la section Références', notesTitle: 'Titre de la section Notes',
        cols: 'Colonnes', showUncited: 'Lister les notes non citées', use: 'Citer avec :'
      },
      logo: {"open": "Créer un logo", "title": "Créateur de logos", "text": "Texte", "emblem": "Symbole", "colors": "Couleurs", "layoutT": "Disposition", "name": "Nom", "tagline": "Slogan", "font": "Police", "bold": "Gras", "upper": "Majuscules", "spacing": "Espacement des lettres", "taglineSpacing": "Espacement du slogan", "taglineSize": "Taille du slogan (%)", "glyph": "Symbole", "letters": "Lettres du monogramme", "container": "Forme", "filled": "Pleine", "outline": "Contour", "glyphScale": "Taille du symbole dans la forme (%)", "primary": "Couleur principale", "secondary": "Couleur du symbole", "nameColor": "Couleur du nom", "taglineColor": "Couleur du slogan", "background": "Fond", "transparent": "Transparent", "layouts": {"horizontal": "Côte à côte", "stacked": "Empilé", "emblem": "Symbole seul", "text": "Texte seul"}, "random": "Surprenez-moi", "apply": "Utiliser ce logo", "downloadSvg": "SVG", "downloadPng": "PNG", "cancel": "Annuler", "hint": "Créez uniquement des marques originales : ne copiez pas les logos, symboles ou noms de marques réelles.", "previewOn": "Aperçu sur fond clair et sombre", "applied": "Logo appliqué.", "edit": "Modifier le logo"},
      wtFlavor: 'Modèle', wtCompany: '{{Infobox company}}', wtGeneric: '{{Infobox}} générique (champs et libellés personnalisés)',
      wtArticle: 'Article complet (wikicode de la page)',
      wtNote: 'Les noms de paramètres suivent les modèles anglais. Les images téléversées ne font pas partie du wikicode : indiquez le nom du fichier dans le champ prévu.',
      copy: 'Copier', download: 'Télécharger', copied: 'Copié dans le presse-papiers.',
      applyJson: 'Appliquer le JSON', importJson: 'Importer un JSON…', exportJson: 'Exporter en JSON',
      jsonInvalid: 'JSON invalide.', jsonApplied: 'Configuration chargée.',
      saveTitle: 'Enregistrer et charger', saveIntro: 'Les configurations sont stockées uniquement dans ce navigateur. Pour les transférer, utilisez Exporter/Importer JSON.',
      slotName: 'Nom de la configuration', save: 'Enregistrer', saved: 'Configuration enregistrée dans le navigateur.', load: 'Charger', del: 'Supprimer',
      noSlots: 'Aucune configuration enregistrée.', close: 'Fermer',
      confirmNew: 'Repartir de zéro ? Les modifications non enregistrées seront perdues.', confirmPreset: 'Charger cet exemple ? Les modifications non enregistrées seront perdues.',
      confirmDelete: 'Supprimer cet élément ?', confirmOverwrite: 'Une configuration porte déjà ce nom. La remplacer ?',
      storageFull: 'Enregistrement impossible : le stockage du navigateur est plein (les grandes images prennent beaucoup de place). Utilisez « Exporter en JSON ».',
      pngFail: 'Impossible de générer le PNG.', pngCors: 'Attention : les images d’autres sites sans autorisation CORS peuvent manquer dans le PNG. Préférez téléverser le fichier.',
      pngDone: 'PNG généré.', htmlDone: 'Page HTML exportée.', imgTooBig: 'Image volumineuse : elle risque de ne pas tenir dans l’enregistrement automatique.',
      autosave: 'Enregistrement automatique activé', footer: 'Powered by Patheon Team',
      disclaimer: 'Projet indépendant et non officiel, sans lien avec une quelconque encyclopédie en ligne ou fondation.'
    }
  };
})();
