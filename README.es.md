# Wikibox Corporate Emulator

**🌐 [Português](README.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)**

> **Powered by Patheon Team**

Editor visual **100 % estático** de fichas (infoboxes) **y páginas wiki completas** de empresas, organizaciones privadas, corporaciones, holdings, conglomerados, startups y entidades similares, al estilo clásico de las enciclopedias wiki basadas en MediaWiki.

Sin backend, sin compilación y sin servidor: solo HTML + CSS + JavaScript puro. Funciona directamente desde GitHub Pages o abriendo un `index.html` en el navegador.

🌐 Interfaz en **Português (BR)**, **English**, **Español**, **Français** y **Русский**.

---

## 🔗 Pruébalo en línea

**▶ [Abrir el editor en español](https://regulusanon.github.io/Wikibox-Corporate-Emulator/es/)**

| Idioma | Enlace |
|---|---|
| 🇪🇸 Español | https://regulusanon.github.io/Wikibox-Corporate-Emulator/es/ |
| 🇧🇷 Português (BR) | https://regulusanon.github.io/Wikibox-Corporate-Emulator/pt/ |
| 🇬🇧 English | https://regulusanon.github.io/Wikibox-Corporate-Emulator/en/ |
| 🇫🇷 Français | https://regulusanon.github.io/Wikibox-Corporate-Emulator/fr/ |
| 🇷🇺 Русский | https://regulusanon.github.io/Wikibox-Corporate-Emulator/ru/ |

Página de inicio (detecta el idioma del navegador): https://regulusanon.github.io/Wikibox-Corporate-Emulator/

---

## ✨ Funciones

### Ficha de la empresa
- Vista previa en tiempo real, fiel a las fichas clásicas de empresas (bordes `#a2a9b1`, fondo `#f8f9fa`, letra al 88 %, 22em de ancho, etiquetas en negrita, listas sin viñetas, indicadores ▲▼■).
- **Todos los aspectos de la empresa**: nombres (oficial, comercial, nativo, romanizado, anteriores), logo e imagen, tipo, cotización, ISIN, industria, predecesora/sucesora, fundación (con tiempo transcurrido automático), fundadores, disolución, sede, establecimientos, área de operación, personas clave, productos, marcas, servicios, producción, propietarios, miembros, empresa matriz, divisiones, filiales, eslogan, sitio web y notas.
- **Datos financieros editables**, cada uno con valor, año y tendencia: **número de empleados**, ingresos, resultado de explotación, EBITDA, **beneficio neto (net income)**, **capitalización bursátil (market cap)**, **valor neto (net worth)**, activos gestionados, activos totales y **patrimonio neto (total equity)**.
- Listas dinámicas (añadir, quitar, reordenar; pegar varias líneas crea varios elementos).
- Campos personalizados (filas, encabezados de sección, texto libre) en cualquier posición.
- Etiquetas editables y opción de **ocultar cualquier fila** sin borrar sus datos.
- Apariencia: idioma de la ficha, ancho, tamaño de letra, alineación y colores del título y de los encabezados.

### Página wiki completa (pseudopágina)
- Emula una página de enciclopedia: cabecera con nombre y lema del sitio (por defecto: *Corpopedia*), buscador, título, pestañas Artículo/Discusión y Leer/Editar/Ver historial, línea de origen, índice lateral, secciones y subsecciones, categorías y pie de página con la fecha de última edición.
- Todo es editable: nombre del sitio, lema, título, nota de cabecera (hatnote), introducción, secciones (`==` / `===`), categorías y pie de página.
- **Generar página a partir de los datos** crea un borrador del artículo (introducción, Historia, Actividades, Dirección, Finanzas con tabla de cifras, Estructura corporativa, caja de navegación y categorías) en el idioma de la ficha.
- El texto admite párrafos, listas (`*`, `#`), enlaces internos y externos, negrita y cursiva.

### Creador de logos
- Herramienta integrada para diseñar el logo de la empresa en SVG: 20 símbolos originales o monograma, 8 formas (círculo, hexágono, escudo…) rellenas o en contorno, nombre y eslogan con 10 fuentes, negrita, mayúsculas y espaciado, colores libres y 4 disposiciones.
- Botón **Sorpréndeme**, vista previa sobre fondo claro y oscuro, descarga en **SVG** o **PNG** y uso directo en la ficha (el logo se puede volver a abrir y editar).
- Funciona en cualquier campo de imagen: logo principal, fichas adicionales e imágenes con pie.

### Cajas adicionales
- **Ficha adicional** (título, colores, imagen, filas y encabezados), **caja de aviso** (6 estilos), **cita destacada**, **imagen con pie**, **tabla** (estilo wikitable) y **caja de navegación**.
- Cada caja puede ir en la introducción, en cualquier sección o al final del artículo.

### Barra de notas al pie totalmente editable
- Lista de notas con clave, tipo (**Referencia [1]** o **Nota [a]**) y texto.
- Cítalas en cualquier lugar (texto, ficha, cajas) con `{{ref|clave}}`, o escribe directamente `<ref>fuente</ref>`, `<ref name="x">…</ref>`, `<ref name="x"/>` y `{{efn|nota}}`.
- Numeración automática según el orden de cita, enlaces de vuelta (^ a b), secciones **Notas** y **Referencias** con títulos editables, columnas y opción de listar las notas no citadas.

### Exportación y almacenamiento
- **PNG** de la ficha o de la página entera (de 1× a 4×).
- Página **HTML** independiente (un solo archivo con los estilos incluidos).
- **Wikitexto**: `{{Infobox company}}`, `{{Infobox}}` genérico o el **artículo completo** (secciones, `<ref>`, `{{Reflist}}`, `{{Notelist}}`, `{{Ambox}}`, `{{Quote box}}`, tablas, `{{Navbox}}` y categorías).
- **JSON**: autoguardado, configuraciones con nombre en el navegador, importación/exportación y arrastrar y soltar. Atajo: `Ctrl/Cmd + S`.
- Vista previa en tema claro/oscuro, zoom y diseño adaptable (en el móvil la ficha ocupa todo el ancho).

### Ejemplos
- Originales y ficticios: **Pantheon Industries Corp** (traducido a los 5 idiomas), **Aurora Holdings S.A.** y **Nimbus Labs**.
- Inspirados en franquicias (fan-made): **Arasaka**, **Militech** (*Cyberpunk*) y **Atlas Corporation** (*Call of Duty*).

## 💻 Uso local

Abre `es/index.html` (u otro idioma) en el navegador, o inicia un servidor sencillo:

```bash
python3 -m http.server 8000
```

## 📁 Estructura

```
.
├── index.html                 # selector / redirección de idioma
├── pt/ en/ es/ fr/ ru/        # el editor en cada idioma (index.html)
├── assets/
│   ├── css/
│   │   ├── app.css            # interfaz del editor
│   │   ├── infobox.css        # emulación de la ficha
│   │   └── page.css           # emulación de la página wiki, cajas y notas
│   ├── js/
│   │   ├── i18n/              # pt.js, en.js, es.js, fr.js, ru.js
│   │   ├── infobox.js         # ficha, notas al pie, wikitexto de la ficha
│   │   ├── page.js            # página, cajas, wikitexto del artículo, generador
│   │   ├── logo.js          # creador de logos
│   │   ├── presets.js         # ejemplos
│   │   └── app.js             # lógica del editor
│   ├── vendor/html2canvas.min.js   # exportación PNG (MIT, incluida localmente)
│   └── img/favicon.svg
├── .nojekyll
├── LICENSE
└── README*.md
```

### Añadir un idioma
1. Copia `assets/js/i18n/en.js` a `assets/js/i18n/xx.js`, cambia `I.en` por `I.xx` y tradúcelo (textos de la interfaz, etiquetas de la ficha, tipos, cabecera de la página y frases del generador).
2. Copia `en/` a `xx/`, cambia `lang="en" data-ui-lang="en"` y añade `<script src="../assets/js/i18n/xx.js">` en todas las páginas.
3. Añade `'xx'` a la lista `LANGS` de `assets/js/app.js` y a la detección del `index.html` raíz.

## ⚠️ Observaciones
- Las imágenes subidas se incrustan (base64) en el JSON y en `localStorage`; las muy grandes pueden superar el límite del navegador. En ese caso, usa **Exportar JSON**.
- Las imágenes de otros sitios solo aparecen en el PNG si su servidor permite CORS.
- La exportación HTML incluye los estilos cuando el sitio se sirve por HTTP (GitHub Pages o un servidor local). Al abrirlo con `file://`, algunos navegadores bloquean la lectura de los estilos.
- Los ejemplos distintos de Pantheon usan datos en inglés (o portugués), con las etiquetas en el idioma elegido.
- Proyecto **independiente y no oficial**, sin afiliación con ninguna enciclopedia en línea ni fundación; no usa logotipos ni marcas de terceros.

## 🙏 Créditos
- Inspirado en el espíritu del [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Exportación PNG con [html2canvas](https://html2canvas.hertzen.com/) (MIT), incluida en `assets/vendor/`.
- Ejemplos originales (Pantheon, Aurora, Nimbus): empresas, logotipos y cifras ficticios.
- Las plantillas inspiradas en franquicias (Arasaka, Militech, Atlas Corporation) son obras fan-made no oficiales. Los datos del universo ficticio se adaptaron de la [Cyberpunk Wiki](https://cyberpunk.fandom.com/) y la [Call of Duty Wiki](https://callofduty.fandom.com/) (Fandom, CC BY-SA). Los emblemas son arte abstracto original, no los logotipos oficiales; todas las marcas pertenecen a sus respectivos dueños.

## 📄 Licencia
MIT — ver [LICENSE](LICENSE).

---

**Powered by Patheon Team**
