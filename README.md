# portfolio-profissional

Site estático (HTML e CSS, sem build). Abra `index.html` no navegador ou rode `python3 -m http.server`.

## Identidade visual

| Cor | Hex | Uso |
| --- | --- | --- |
| Off-white | `#F7F2EB` | Fundo predominante |
| Marrom grafite | `#493B38` | Textos e títulos |
| Laranja coral | `#D96F45` | Botões, sublinhado de links, chamadas de ação |
| Rosa queimado | `#D98C91` | Detalhes e elementos gráficos |
| Rosa pêssego | `#E9B7A5` | Fundo de cards e seções |
| Areia | `#D8C1A1` | Fundo de cards e seções |

As cores ficam em variáveis no início de `styles.css`; a ilustração em `index.html` usa os mesmos valores.

- Tipografia: Young Serif nos títulos, Figtree no texto (ambas OFL, em `assets/fonts`).
- Contraste: o coral não tem contraste para texto pequeno sobre off-white. Por isso os links usam texto grafite com sublinhado coral, e os botões, texto branco em negrito a partir de 19px.

## Links por recorte

A mesma página tem três versões, escolhidas pelo final do endereço:

| Final do link | Para quais vagas |
| --- | --- |
| (nenhum) ou `#inicio` | Visão geral |
| `#institucional` | Projetos e relações institucionais |
| `#impacto` | Gestão e impacto social |

No HTML, as classes `so-geral`, `so-institucional` e `so-impacto` marcam o que aparece em cada versão.
