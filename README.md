# portfolio-profissional

Portfólio de Mizpá Mariano Barros. Site estático em HTML, CSS e um pequeno JavaScript, sem etapa de build.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Página inicial: apresentação, recortes, projetos, artigo, competências, experiências, formação e contato |
| `biblioteca.html` | Todos os documentos dos projetos, por categoria |
| `projetos/` | Uma página por projeto demonstrativo |
| `documentos/` | Arquivos originais dos projetos, uma pasta por projeto (lista em `documentos/README.md`) |
| `documentos/curriculo/` | Currículo em PDF, sem telefone |
| `assets/compartilhar.png` | Imagem que aparece ao compartilhar o link |
| `assets/logos/` | Logotipos das instituições, com fundo transparente. Pertencem a cada instituição |
| `assets/previews/` | Imagens geradas a partir dos próprios documentos |
| `styles.css` | Identidade visual e componentes de todas as páginas |
| `recortes.js` | Troca de recorte e do primeiro projeto |
| `assets/fonts/` | Fontes e licenças (OFL) |

Para ver no computador, rode `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

## Publicar no GitHub Pages

1. Junte esta branch à `main` (pull request ou merge).
2. No plano gratuito, deixe o repositório público: **Settings > General > Danger Zone > Change visibility**.
3. Em **Settings > Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`. Salve.
4. Em alguns minutos o site abre em `https://mizbarros.github.io/portfolio-profissional/`.

Cada novo envio à `main` atualiza o site.

## Links por recorte

| Final do link | Para quais vagas |
| --- | --- |
| (nenhum) ou `#inicio` | Visão geral |
| `#institucional` | Projetos e relações institucionais |
| `#impacto` | Gestão e impacto social |

As classes `so-geral`, `so-institucional` e `so-impacto` marcam o que aparece em cada versão. A ordem das seções é a do `index.html`, igual em todos os recortes.

## Identidade visual

| Cor | Hex | Uso |
| --- | --- | --- |
| Off-white | `#F7F2EB` | Fundo predominante |
| Marrom grafite | `#493B38` | Textos e títulos |
| Laranja coral | `#D96F45` | Botões, sublinhado de links, chamadas de ação |
| Rosa queimado | `#D98C91` | Detalhes e elementos gráficos |
| Rosa pêssego | `#E9B7A5` | Fundo de cards e seções |
| Areia | `#D8C1A1` | Fundo de cards e seções |

As cores ficam em variáveis no início de `styles.css`; a ilustração em `index.html` e o `favicon.svg` usam os mesmos valores.

- Tipografia: Young Serif nos títulos, Figtree no texto.
- Contraste: o coral não tem contraste para texto pequeno sobre off-white. Por isso os links usam texto grafite com sublinhado coral, e os botões, texto branco em negrito a partir de 19px.

### Componentes reutilizáveis

`botao`, `selo`, `lide`, `lista`, `dupla` (título e texto lado a lado), `bloco` (seção de projeto), `logos` (instituições da trajetória), `fatos` (números do projeto), `indice` (menu interno), `faixa` (destaque), `parte` (subseção), `exemplo` (dados fictícios), `decisoes` (termo e explicação), `documentos` (arquivos para abrir ou baixar), `galeria` (prévias lado a lado) e tabelas. No celular, as tabelas viram listas usando o atributo `data-l` de cada célula.

## Atualizar um documento

Substitua o arquivo em `documentos/`, com o mesmo nome. Se a figura mudar, atualize também a imagem em `assets/previews/`. Um arquivo novo entra na página do projeto e em `biblioteca.html`.
