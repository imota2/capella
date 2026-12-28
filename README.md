# CAPELLA — THE LOST ARCHIVE

Portfólio pessoal de desenvolvimento apresentado como um arquivo digital recuperado. O projeto usa uma linguagem editorial/arquivística, com navegação por dossiê e foco em identidade, projetos e capacidades reais.

## Stack

- React 19
- TypeScript (modo estrito no app)
- Vite 8
- CSS Modules + variáveis CSS (tokens)
- Fontes locais via `@fontsource` (Cormorant Garamond, Inter, IBM Plex Mono)

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

Verificações úteis:

```bash
npm run typecheck
npm run lint
```

## Onde editar

- `src/data/profile.ts` — dados pessoais/contatos confirmados, manifesto, formação, trajetória e metadados do arquivo.
- `src/data/projects.ts` — registros de projetos (descrição, features, tecnologias, status, origem, placa visual).
- `src/data/navigation.ts` — itens da navegação principal.
- `src/data/capabilities.ts` — categorias e itens de capacidades (sem barras/percentuais inventados).
- `src/styles/tokens.css` — tokens de cor, tipografia, espaçamento e layout.
- `src/styles/global.css` e `src/styles/typography.css` — base global e classes tipográficas utilitárias.
- `src/components/` — componentes de UI/layout/navegação.
- `src/sections/` — seções da página.

## Assets

- Emblema (fonte): `/home/mkkot/Downloads/Emblema Bordado da Rosa dos Ventos.png` (bordado/compasso original do proprietário).
- Emblema (site): `public/emblem-320.webp` e `public/emblem.webp` (com alpha, usados pelo `<picture>` no componente `Emblem`), com fallback não-WebP real em `public/emblem.png` (570w, alpha).
- Placas de projeto: `public/plates/FILE_00X.svg` (referenciadas em `src/data/projects.ts`).
- Ícones/OG/manifesto: `public/favicon.svg`, `public/og-cover.png`, `public/icon-192.png`, `public/icon-512.png`, `public/site.webmanifest`.
  - `icon-192.png` e `icon-512.png` são ícones PWA gerados separadamente (pelo orquestrador/processo de assets).

Para trocar o emblema, mantenha os arquivos em `public/` com os mesmos nomes (ou atualize `src/components/ui/Emblem.tsx`). Para trocar placas, substitua os SVGs em `public/plates/` ou ajuste os caminhos em `src/data/projects.ts`.

## Notas de conteúdo

- Idioma principal: português (pt-BR).
- As coordenadas exibidas no arquivo/rodapé são **decorativas** (motivo visual), não localização precisa.
- Nenhum dado pessoal, cliente, métrica, link ou funcionalidade foi inventado. Registros sem URL pública confirmada ficam sem `repository`/`demo`.
- **Domínio/SEO:** `og:image` usa caminho relativo e ainda não há `<link rel="canonical">` em `index.html`, porque nenhum domínio público foi confirmado. Na publicação, defina o domínio final, adicione o `canonical` e converta `og:image`/`twitter:image` em URLs absolutas.

## O que o proprietário ainda precisa confirmar/substituir

- Links públicos (repositório/demo) de cada projeto, quando existirem.
- Status final de projetos marcados como locais/em desenvolvimento.
- Foto/representação pessoal real (atualmente `photo: null`).
- Domínio/canonical URL público e URLs absolutas de `og:image`/`canonical` (quando publicar).
- Revisão final dos textos de bio/manifesto para o tom desejado.
