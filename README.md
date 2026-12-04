# Wikibox Corporate Emulator

**🌐 [Português](README.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)**

> **Powered by Patheon Team**

Editor visual **100% estático** de infoboxes **e páginas wiki completas** de empresas, organizações privadas, corporações, holdings, conglomerados, startups e entidades similares — no estilo clássico das enciclopédias wiki baseadas em MediaWiki.

Sem backend, sem build, sem servidor: só HTML + CSS + JavaScript puro. Roda direto do GitHub Pages ou abrindo um `index.html` no navegador.

🌐 Interface em **Português (BR)**, **English**, **Español**, **Français** e **Русский**.

---

## 🔗 Acesse online

**▶ [Abrir o editor em Português](https://regulusanon.github.io/Wikibox-Corporate-Emulator/pt/)**

| Idioma | Link |
|---|---|
| 🇧🇷 Português (BR) | https://regulusanon.github.io/Wikibox-Corporate-Emulator/pt/ |
| 🇬🇧 English | https://regulusanon.github.io/Wikibox-Corporate-Emulator/en/ |
| 🇪🇸 Español | https://regulusanon.github.io/Wikibox-Corporate-Emulator/es/ |
| 🇫🇷 Français | https://regulusanon.github.io/Wikibox-Corporate-Emulator/fr/ |
| 🇷🇺 Русский | https://regulusanon.github.io/Wikibox-Corporate-Emulator/ru/ |

Página inicial (detecta o idioma do navegador): https://regulusanon.github.io/Wikibox-Corporate-Emulator/

---

## ✨ Recursos

### Infobox da empresa
- Prévia em tempo real, com fidelidade visual às infoboxes de empresas (bordas `#a2a9b1`, fundo `#f8f9fa`, fonte a 88%, 22em de largura, rótulos em negrito, listas sem marcadores, indicadores ▲▼■).
- **Todos os aspectos da companhia**: nomes (oficial, comercial, nativo, romanizado, anteriores), logo e imagem, tipo, cotação, ISIN, indústria, antecessora/sucessora, fundação (com tempo decorrido automático), fundadores, encerramento, sede, locais, área servida, pessoas-chave, produtos, marcas, serviços, produção, proprietários, membros, empresa-mãe, divisões, subsidiárias, slogan, website e notas.
- **Dados financeiros editáveis**, cada um com valor, ano e tendência: **número de funcionários**, receita, lucro operacional, EBITDA, **lucro líquido (net income)**, **valor de mercado (market cap)**, **valor líquido (net worth)**, ativos sob gestão, ativos totais e **patrimônio líquido (total equity)**.
- Listas dinâmicas (adicionar, remover, reordenar; colar várias linhas cria vários itens).
- Campos personalizados (linhas, cabeçalhos de seção, texto livre) em qualquer posição.
- Rótulos editáveis e **ocultar qualquer linha** sem apagar os dados.
- Aparência: idioma da caixa, largura, fonte, alinhamento, cores do título e dos cabeçalhos.

### Página wiki completa (pseudopágina)
- Emulação de uma página de enciclopédia: cabeçalho com nome e slogan do site (padrão: *Corpopédia*), busca, título, abas Artigo/Discussão, Ler/Editar/Ver histórico, linha de origem, sumário lateral, seções e subseções, categorias e rodapé com data da última edição.
- Tudo editável: nome do site, slogan, título, nota de topo (hatnote), introdução, seções (`==` / `===`), categorias e rodapé.
- **Gerar página a partir dos dados**: cria um rascunho de artigo (introdução, História, Atividades, Liderança, Finanças com tabela de indicadores, Estrutura corporativa, caixa de navegação e categorias) no idioma da caixa.
- Texto com parágrafos, listas (`*`, `#`), links internos/externos, negrito e itálico.

### Criador de logos
- Ferramenta integrada para criar a logo da empresa em SVG: 20 símbolos originais ou monograma, 8 formas (círculo, hexágono, escudo…) preenchidas ou em contorno, nome e slogan com 10 fontes, negrito, maiúsculas e espaçamento, cores livres e 4 layouts.
- Botão **Surpreenda-me**, prévia em fundo claro e escuro, download em **SVG** ou **PNG** e aplicação direta na infobox (a logo pode ser reaberta e editada depois).
- Funciona em qualquer campo de imagem: logo principal, infoboxes adicionais e imagens com legenda.

### Caixas adicionais
- **Infobox adicional** (título, cores, imagem, linhas e cabeçalhos), **caixa de aviso** (6 estilos), **citação em destaque**, **imagem com legenda**, **tabela** (estilo wikitable) e **caixa de navegação**.
- Cada caixa pode ser colocada na introdução, em qualquer seção ou no fim do artigo.

### Barra de notas de rodapé totalmente editável
- Lista de notas com chave, tipo (**Referência [1]** ou **Nota [a]**) e texto.
- Cite em qualquer lugar (texto, infobox, caixas) com `{{ref|chave}}`, ou escreva direto `<ref>fonte</ref>`, `<ref name="x">…</ref>`, `<ref name="x"/>` e `{{efn|nota}}`.
- Numeração automática pela ordem de citação, links de ida e volta (^ a b), seções **Notas** e **Referências** com títulos editáveis, colunas e opção de listar notas não citadas.

### Exportação e armazenamento
- **PNG** da infobox ou da página inteira (1× a 4×).
- **HTML** autônomo da página (um único arquivo com os estilos embutidos).
- **Wikitext**: `{{Infobox company}}`, `{{Infobox}}` genérico ou **artigo completo** (seções, `<ref>`, `{{Reflist}}`, `{{Notelist}}`, `{{Ambox}}`, `{{Quote box}}`, tabelas, `{{Navbox}}` e categorias).
- **JSON**: salvamento automático, configurações nomeadas no navegador, importação/exportação e arrastar-e-soltar. Atalho `Ctrl/Cmd + S`.
- Prévia em tema claro/escuro, zoom e layout responsivo (no celular a caixa ocupa a largura toda).

### Exemplos
- Originais e fictícios: **Pantheon Industries Corp** (traduzido nos 5 idiomas), **Aurora Holdings S.A.**, **Nimbus Labs**.
- Inspirados em franquias (fan-made): **Arasaka**, **Militech** (*Cyberpunk*) e **Atlas Corporation** (*Call of Duty*).

## 💻 Uso local

Abra `pt/index.html` (ou outro idioma) no navegador, ou rode um servidor simples:

```bash
python3 -m http.server 8000
```

## 📁 Estrutura

```
.
├── index.html                 # escolha / redirecionamento de idioma
├── pt/ en/ es/ fr/ ru/        # o editor em cada idioma (index.html)
├── assets/
│   ├── css/
│   │   ├── app.css            # interface do editor
│   │   ├── infobox.css        # emulação da infobox
│   │   └── page.css           # emulação da página wiki, caixas e notas
│   ├── js/
│   │   ├── i18n/              # pt.js, en.js, es.js, fr.js, ru.js
│   │   ├── infobox.js         # infobox, notas de rodapé, wikitext da infobox
│   │   ├── page.js            # página, caixas, wikitext do artigo, gerador
│   │   ├── logo.js          # logo maker
│   │   ├── presets.js         # exemplos
│   │   └── app.js             # lógica do editor
│   ├── vendor/html2canvas.min.js   # exportação PNG (MIT, incluída localmente)
│   └── img/favicon.svg
├── .nojekyll
├── LICENSE
└── README.md
```

### Adicionar um idioma
1. Copie `assets/js/i18n/en.js` para `assets/js/i18n/xx.js`, troque `I.en` por `I.xx` e traduza (textos da interface, rótulos da caixa, tipos, cabeçalho da página e frases do gerador).
2. Copie `en/` para `xx/`, troque `lang="en" data-ui-lang="en"` e adicione `<script src="../assets/js/i18n/xx.js">` em todas as páginas.
3. Inclua `'xx'` na lista `LANGS` de `assets/js/app.js` e na detecção do `index.html` da raiz.

## ⚠️ Observações
- Imagens enviadas ficam embutidas (base64) no JSON e no `localStorage`; imagens muito grandes podem estourar o limite do navegador — use **Exportar JSON**.
- Imagens de outros sites só aparecem no PNG se o servidor permitir CORS.
- A exportação HTML embute os estilos quando o site é servido por HTTP (GitHub Pages ou servidor local). Abrindo via `file://`, alguns navegadores bloqueiam a leitura dos estilos.
- Os exemplos que não são a Pantheon usam dados em inglês (ou português) com os rótulos no idioma escolhido.
- Projeto **independente e não oficial**, sem afiliação com qualquer enciclopédia on-line ou fundação; não usa logotipos nem marcas de terceiros.

---

## 🙏 Créditos
- Inspirado no espírito do [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Exportação PNG com [html2canvas](https://html2canvas.hertzen.com/) (MIT), incluída em `assets/vendor/`.
- Exemplos originais (Pantheon, Aurora, Nimbus): empresas, logos e números fictícios.
- Modelos inspirados em franquias (Arasaka, Militech, Atlas Corporation) são trabalhos fan-made não oficiais. Os dados do universo ficcional foram adaptados da [Cyberpunk Wiki](https://cyberpunk.fandom.com/) e da [Call of Duty Wiki](https://callofduty.fandom.com/) (Fandom, CC BY-SA). Os emblemas são arte abstrata original, não os logotipos oficiais; todas as marcas pertencem aos seus donos.

## 📄 Licença
MIT — veja [LICENSE](LICENSE).

---

**Powered by Patheon Team**
