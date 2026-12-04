# Wikibox Corporate Emulator

**🌐 [Português](README.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)**

> **Powered by Patheon Team**

Éditeur visuel **100 % statique** d’infobox **et de pages wiki complètes** d’entreprises, d’organisations privées, de sociétés, de holdings, de conglomérats, de start-up et d’entités similaires, dans le style classique des encyclopédies wiki basées sur MediaWiki.

Pas de backend, pas de compilation, pas de serveur : uniquement HTML + CSS + JavaScript natif. Il fonctionne directement depuis GitHub Pages ou en ouvrant un `index.html` dans le navigateur.

🌐 Interface en **Português (BR)**, **English**, **Español**, **Français** et **Русский**.

---

## 🔗 Essayer en ligne

**▶ [Ouvrir l’éditeur en français](https://regulusanon.github.io/Wikibox-Corporate-Emulator/fr/)**

| Langue | Lien |
|---|---|
| 🇫🇷 Français | https://regulusanon.github.io/Wikibox-Corporate-Emulator/fr/ |
| 🇧🇷 Português (BR) | https://regulusanon.github.io/Wikibox-Corporate-Emulator/pt/ |
| 🇬🇧 English | https://regulusanon.github.io/Wikibox-Corporate-Emulator/en/ |
| 🇪🇸 Español | https://regulusanon.github.io/Wikibox-Corporate-Emulator/es/ |
| 🇷🇺 Русский | https://regulusanon.github.io/Wikibox-Corporate-Emulator/ru/ |

Page d’accueil (détecte la langue du navigateur) : https://regulusanon.github.io/Wikibox-Corporate-Emulator/

---

## ✨ Fonctionnalités

### Infobox de l’entreprise
- Aperçu en temps réel, fidèle aux infobox classiques d’entreprises (bordures `#a2a9b1`, fond `#f8f9fa`, texte à 88 %, largeur de 22em, libellés en gras, listes sans puces, indicateurs ▲▼■).
- **Tous les aspects de l’entreprise** : noms (officiel, commercial, natif, romanisé, anciens), logo et image, forme juridique, cotation, ISIN, secteur d’activité, prédécesseur/successeur, fondation (avec ancienneté calculée automatiquement), fondateurs, disparition, siège, implantations, zone desservie, personnes clés, produits, marques, services, production, propriétaires, membres, société mère, divisions, filiales, slogan, site web et notes.
- **Données financières modifiables**, chacune avec valeur, année et tendance : **effectif**, chiffre d’affaires, résultat d’exploitation, EBITDA, **résultat net (net income)**, **capitalisation boursière (market cap)**, **valeur nette (net worth)**, actifs sous gestion, total de l’actif et **capitaux propres (total equity)**.
- Listes dynamiques (ajouter, retirer, réordonner ; coller plusieurs lignes crée plusieurs éléments).
- Champs personnalisés (lignes, en-têtes de section, texte libre) à n’importe quelle position.
- Libellés modifiables et possibilité de **masquer n’importe quelle ligne** sans effacer ses données.
- Apparence : langue de l’infobox, largeur, taille du texte, alignement, couleurs du titre et des en-têtes.

### Page wiki complète (pseudo-page)
- Émule une page d’encyclopédie : en-tête avec nom et devise du site (par défaut : *Corpopédie*), champ de recherche, titre, onglets Article/Discussion et Lire/Modifier/Voir l’historique, ligne d’origine, sommaire latéral, sections et sous-sections, catégories et pied de page avec la date de dernière modification.
- Tout est modifiable : nom du site, devise, titre, bandeau d’homonymie (hatnote), introduction, sections (`==` / `===`), catégories et pied de page.
- **Générer la page à partir des données** rédige un brouillon d’article (introduction, Histoire, Activités, Direction, Données financières avec tableau de chiffres, Structure du groupe, boîte de navigation et catégories) dans la langue de l’infobox.
- Le texte accepte paragraphes, listes (`*`, `#`), liens internes et externes, gras et italique.

### Créateur de logos
- Outil intégré pour dessiner le logo de l’entreprise en SVG : 20 symboles originaux ou un monogramme, 8 formes (cercle, hexagone, écusson…) pleines ou en contour, nom et slogan avec 10 polices, gras, majuscules et espacement, couleurs libres et 4 dispositions.
- Bouton **Surprenez-moi**, aperçu sur fond clair et sombre, téléchargement **SVG** ou **PNG** et utilisation directe dans l’infobox (le logo peut être rouvert et modifié).
- Disponible dans tous les champs d’image : logo principal, infobox supplémentaires et images légendées.

### Boîtes supplémentaires
- **Infobox supplémentaire** (titre, couleurs, image, lignes et en-têtes), **bandeau** (6 styles), **citation mise en avant**, **image légendée**, **tableau** (style wikitable) et **boîte de navigation**.
- Chaque boîte peut être placée dans l’introduction, dans n’importe quelle section ou en bas de l’article.

### Barre de notes entièrement modifiable
- Liste de notes avec clé, type (**Référence [1]** ou **Note [a]**) et texte.
- Citez-les n’importe où (texte, infobox, boîtes) avec `{{ref|clé}}`, ou écrivez directement `<ref>source</ref>`, `<ref name="x">…</ref>`, `<ref name="x"/>` et `{{efn|note}}`.
- Numérotation automatique selon l’ordre de citation, liens de retour (^ a b), sections **Notes** et **Références** aux titres modifiables, mise en colonnes et option pour lister les notes non citées.

### Export et stockage
- **PNG** de l’infobox ou de la page entière (de 1× à 4×).
- Page **HTML** autonome (un seul fichier avec les styles intégrés).
- **Wikicode** : `{{Infobox company}}`, `{{Infobox}}` générique ou **article complet** (sections, `<ref>`, `{{Reflist}}`, `{{Notelist}}`, `{{Ambox}}`, `{{Quote box}}`, tableaux, `{{Navbox}}` et catégories).
- **JSON** : enregistrement automatique, configurations nommées dans le navigateur, import/export et glisser-déposer. Raccourci : `Ctrl/Cmd + S`.
- Aperçu en thème clair/sombre, zoom et mise en page adaptative (sur mobile, l’infobox occupe toute la largeur).

### Exemples
- Originaux et fictifs : **Pantheon Industries Corp** (traduit dans les 5 langues), **Aurora Holdings S.A.** et **Nimbus Labs**.
- Inspirés de franchises (fan-made) : **Arasaka**, **Militech** (*Cyberpunk*) et **Atlas Corporation** (*Call of Duty*).

## 💻 Utilisation locale

Ouvrez `fr/index.html` (ou une autre langue) dans le navigateur, ou lancez un serveur simple :

```bash
python3 -m http.server 8000
```

## 📁 Structure

```
.
├── index.html                 # choix / redirection de langue
├── pt/ en/ es/ fr/ ru/        # l’éditeur dans chaque langue (index.html)
├── assets/
│   ├── css/
│   │   ├── app.css            # interface de l’éditeur
│   │   ├── infobox.css        # émulation de l’infobox
│   │   └── page.css           # émulation de la page wiki, des boîtes et des notes
│   ├── js/
│   │   ├── i18n/              # pt.js, en.js, es.js, fr.js, ru.js
│   │   ├── infobox.js         # infobox, notes, wikicode de l’infobox
│   │   ├── page.js            # page, boîtes, wikicode de l’article, générateur
│   │   ├── logo.js          # créateur de logos
│   │   ├── presets.js         # exemples
│   │   └── app.js             # logique de l’éditeur
│   ├── vendor/html2canvas.min.js   # export PNG (MIT, inclus localement)
│   └── img/favicon.svg
├── .nojekyll
├── LICENSE
└── README*.md
```

### Ajouter une langue
1. Copiez `assets/js/i18n/en.js` vers `assets/js/i18n/xx.js`, remplacez `I.en` par `I.xx` et traduisez-le (textes de l’interface, libellés de l’infobox, types, en-tête de page et phrases du générateur).
2. Copiez `en/` vers `xx/`, changez `lang="en" data-ui-lang="en"` et ajoutez `<script src="../assets/js/i18n/xx.js">` à toutes les pages.
3. Ajoutez `'xx'` à la liste `LANGS` de `assets/js/app.js` et à la détection du `index.html` racine.

## ⚠️ Remarques
- Les images téléversées sont intégrées (base64) dans le JSON et le `localStorage` ; les très grandes images peuvent dépasser la limite du navigateur. Dans ce cas, utilisez **Exporter en JSON**.
- Les images provenant d’autres sites n’apparaissent dans le PNG que si leur serveur autorise le CORS.
- L’export HTML intègre les styles lorsque le site est servi en HTTP (GitHub Pages ou serveur local). Ouvert via `file://`, certains navigateurs bloquent la lecture des styles.
- Les exemples autres que Pantheon utilisent des données en anglais (ou en portugais), avec les libellés dans la langue choisie.
- Projet **indépendant et non officiel**, sans lien avec une quelconque encyclopédie en ligne ou fondation ; il n’utilise aucun logo ni aucune marque de tiers.

## 🙏 Crédits
- Inspiré de l’esprit du [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Export PNG avec [html2canvas](https://html2canvas.hertzen.com/) (MIT), inclus dans `assets/vendor/`.
- Exemples originaux (Pantheon, Aurora, Nimbus) : entreprises, logos et chiffres fictifs.
- Les modèles inspirés de franchises (Arasaka, Militech, Atlas Corporation) sont des créations fan-made non officielles. Les données de l’univers de fiction ont été adaptées du [Cyberpunk Wiki](https://cyberpunk.fandom.com/) et du [Call of Duty Wiki](https://callofduty.fandom.com/) (Fandom, CC BY-SA). Les emblèmes sont des créations abstraites originales, et non les logos officiels ; toutes les marques appartiennent à leurs propriétaires respectifs.

## 📄 Licence
MIT — voir [LICENSE](LICENSE).

---

**Powered by Patheon Team**
