# Angola Cables — Guia de Estilo UI & UX (`DESIGN_SYSTEM.md`)

Especificação oficial do sistema visual, padrões de interacção, acessibilidade e performance do portal [angolacables.com](https://angolacables.com), destinada a garantir coerência total entre o portal institucional e projectos satélite (incluindo o **Programa de Parceiros**).

---

## 1. Identidade Visual — *Obsidian-Navy & Electric Cyan*

- **Direcção estética:** infra-estrutura tecnológica crítica, editorial de alta precisão e clareza corporativa.
- **Ritmo cromático:** alternância intencional entre **faixas escuras imersivas** (*hero*, navegação flutuante, barras KPI, secções de destaque técnico e rodapé) e **superfícies claras limpas** (`#f4f7fb` + cartões `#ffffff`) para leitura de conteúdo denso, formulários e documentação.
- **Assinaturas visuais da marca:**
  1. **Command Hero arredondado:** secção escura com `border-radius: 0 0 32px 32px` (`24px` em mobile), fotografia de fundo em `<img>` (`object-fit: cover`), *overlay* em gradiente azul-profundo e halo radial ciano no canto superior esquerdo.
  2. **Linha superior luminosa (`2px`):** filete horizontal subtil no topo dos cartões principais, painéis editoriais e rodapé:
     ```css
     background: linear-gradient(90deg, transparent, #28C1FD, #6366f1, transparent);
     ```
  3. **Sobreposição estrutural (*overlap*):** barras de KPIs, *tab switchers* ou decks de conteúdo entram `-34px` a `-58px` sobre a base do *hero*, criando profundidade e continuidade vertical.

---

## 2. Tokens CSS & Paleta de Cores

```css
:root {
  /* Fundos Escuros */
  --ac-navy-deep: #02071a;       /* Base de heroes, theme-color, fundo inicial sem flash branco */
  --ac-navy: #050d26;            /* Painéis escuros, botões secundários */
  --ac-navy-solid: #050b22;      /* Tab switcher opaco e superfícies flutuantes sólidas */
  --ac-navy-mid: #081844;        /* Gradientes de cartões escuros e action cards */
  --ac-footer-bg: #040921;       /* Base do rodapé e drawer mobile */
  --ac-panel-dark: #060d26;      /* Painéis glassmórficos */

  /* Acentos da Marca */
  --ac-cyan: #28C1FD;            /* Destaque em fundo escuro, ícones, badges, CTA primário */
  --ac-cyan-deep: #0ea5e9;       /* Extremidade de gradiente dos botões CTA */
  --ac-cyan-ink: #0284c7;        /* Texto/links/kickers sobre fundo claro (contraste AA) */
  --ac-indigo: #6366f1;          /* Apenas no filete superior ciano→índigo */

  /* Superfícies & Texto (Modo Claro) */
  --ac-surface: #f4f7fb;         /* Fundo base das páginas interiores */
  --ac-card-bg: #ffffff;         /* Cartões, painéis e formulários */
  --ac-ink: #0f172a;             /* Títulos e texto principal sobre claro */
  --ac-muted: #475569;           /* Parágrafos e descrições */
  --ac-subtle: #64748b;          /* Metadados e legendas */
  --ac-line: rgba(5, 13, 38, 0.09);

  /* Texto & Bordas sobre Escuro */
  --ac-ink-dark: #f8fafc;
  --ac-soft-dark: rgba(226, 232, 240, 0.85);
  --ac-bd-dark: rgba(255, 255, 255, 0.12);
  --ac-bd-soft: rgba(255, 255, 255, 0.08);
  --ac-cyan-tint: rgba(40, 193, 253, 0.14);
  --ac-cyan-bd: rgba(40, 193, 253, 0.36);

  /* Semântica */
  --ac-ok: #10b981;
  --ac-warn: #d97706;
  --ac-err: #ef4444;

  /* Sombras & Movimento */
  --ac-shadow-light: 0 22px 54px -26px rgba(2, 7, 26, 0.16);
  --ac-shadow-dark: 0 24px 52px -18px rgba(0, 2, 16, 0.68);
  --ac-ease: 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  --ac-ease-media: 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 3. Tipografia & Hierarquia

- **Fontes:** `Poppins` (`400`, `500`, `600`, `700`, `800`) como fonte principal de interface e leitura; `Sora` (`400`, `600`, `700`, `800`) para acentos técnicos opcionais.
- **Escala tipográfica fluida (`clamp()`):**

| Elemento | Tamanho | Peso | Altura de linha | Tracking / Regras |
| :--- | :--- | :---: | :---: | :--- |
| **Hero `<h1>`** | `clamp(1.85rem, 4.2vw, 3.25rem)` | `800` | `1.12–1.15` | `-0.025em`, `text-wrap: balance`, **sem `<br />` forçados** |
| **Secção `<h2>`** | `clamp(1.5rem, 2.8vw, 2.25rem)` | `800` | `1.18` | `-0.025em` |
| **Subtítulo `<h3>`** | `1.02rem–1.26rem` | `700` | `1.28–1.35` | — |
| **Lead / Subtítulo Hero** | `clamp(0.96rem, 1.25vw, 1.12rem)` | `400–500` | `1.65` | `max-width: 680–760px` |
| **Corpo de texto** | `0.95rem–0.98rem` | `400` | `1.66–1.72` | Cor `#475569` em claro |
| **Kicker / Eyebrow** | `0.72rem–0.78rem` | `700–800` | `1.2` | `0.08–0.09em`, `uppercase`, usar `<p>` ou `<span>` (nunca `<h4>`) |

---

## 4. Arquitectura de Layout & Responsividade

- **Contentor máximo:** `1260px` (páginas editoriais/documentação) a `1320px` (navegação, catálogos, detalhe de soluções e rodapé).
- **Ritmo vertical:** `padding-block: clamp(44px, 6vw, 84px)` por secção; *hero* com `padding-top: 132px` (desktop) / `112px` (mobile) para compensar a navbar flutuante.
- **Padrões de composição:**
  - **Command Hero + Barra Sobreposta:** *hero* escuro seguido de barra KPI de 4 colunas (`#02081c`, `margin-top: -54px`), *tab switcher* opaco (`#050b22`, `margin-top: -34px`) ou deck de 2 colunas (`margin-top: -58px`).
  - **Grelha de 3 colunas:** `grid-template-columns: repeat(3, minmax(0, 1fr))`, `gap: 20–24px`, cartões com `height: 100%` e CTA global centrado abaixo da grelha.
  - **Layout Editorial de 2 colunas:** sidebar *sticky* (`290px`, `top: 104px`) + cartão documental principal (`minmax(0, 1fr)`).
- **Breakpoints:**
  - `≤ 959px`: grelhas multi-coluna colapsam para 1 coluna; navegação muda para *drawer* lateral direito; *hero* passa a `border-radius: 0 0 24px 24px`.
  - `≤ 640px`: botões primários/secundários a `width: 100%`, empilhamento vertical limpo e margens compactas.

---

## 5. Biblioteca de Componentes

### 5.1 Navbar Flutuante (*Obsidian-Glass Pill*)
- Fixa no topo (`top: 14px`, `height: 68px`, `width: min(1320px, calc(100% - 32px))`, `border-radius: 999px`).
- Fundo `rgba(5, 11, 34, 0.92)` com halo ciano subtil e `backdrop-filter: blur(10px)`.
- Trilha central em cápsula (`background: rgba(255, 255, 255, 0.045)`, `border: 1px solid rgba(255, 255, 255, 0.08)`).
- *Drawer* mobile à direita (`width: min(88vw, 370px)`, `border-radius: 22px 0 0 22px`, fundo `#040921`).

### 5.2 Botões (*Pill*, sem `uppercase`)
- **Primário (Ciano):** `border-radius: 999px`, `background: linear-gradient(135deg, #28C1FD, #0ea5e9)`, texto `#02122b`, `font-weight: 700`, sombra ciano difusa.
- **Secundário sobre Claro (Navy):** `background: linear-gradient(135deg, #050d26, #081844)`, `border: 1px solid rgba(40, 193, 253, 0.35)`, texto `#ffffff`; no *hover* transita para o gradiente ciano com texto `#02122b`.
- **Ghost sobre Escuro:** `background: rgba(255, 255, 255, 0.08)`, `border: 1px solid rgba(255, 255, 255, 0.2)`, texto `#ffffff`.

### 5.3 Floating Segmented Tab Switcher
- Cápsula de fundo **sólido opaco `#050b22`** (nunca translúcido sobre conteúdo claro), `border-radius: 999px`, `border: 1px solid rgba(40, 193, 253, 0.28)`.
- Scroll horizontal táctil em mobile com scrollbar oculta; separador activo em gradiente ciano com texto `#02122b`.

### 5.4 Cartões, Painéis & Callouts
- Raios: `24px` (painéis principais), `20–22px` (cartões de grelha), `14–16px` (*callouts* e caixas interiores), `10–12px` (inputs e pequenos badges numéricos).
- Delimitação exclusivamente por **bordas uniformes subtis (`border: 1px solid ...`)**, contraste de superfície e espaçamento.
- **Proibição explícita de UI:** nunca usar faixas laterais decorativas `border-left: 2px/3px/4px solid ...` (padrão típico de código gerado por IA) em *callouts*, cartões, alertas, *toasts*, cabeçalhos ou itens activos de navegação. Só é aceitável `border-left` estrutural de `1px` em separadores de colunas/drawers ou em citações `<blockquote>`.

### 5.5 Rodapé (*Obsidian-Glass*)
- Fundo `linear-gradient(180deg, #060d26 0%, #040921 100%)` com halo radial ciano no topo e filete luminoso de `2px`.
- Grelha de 4 colunas: marca + descrição + CTA *pill* + redes sociais + navegação útil e links legais.

---

## 6. Movimento & Micro-interacções

- Elevação subtil no *hover*: `transform: translateY(-1px)` (botões) a `translateY(-4px)` (cartões).
- Setas em links/CTAs deslocam `translateX(3px)` no *hover*.
- Imagens em cartões fazem `scale(1.06)` suave dentro de `overflow: hidden`.
- Animações contínuas de fundo (orbes, pulsos SVG) devem pausar fora do *viewport* (`.is-offscreen { animation-play-state: paused; }`) e respeitar `prefers-reduced-motion`.

---

## 7. UX, Acessibilidade, SEO & Performance

- **Acessibilidade:**
  - Link `Saltar para o conteúdo principal` (`.ac-skip-link`) ligado a `<main id="main-content">`.
  - Foco visível de alto contraste (`outline: 2px solid #28C1FD; outline-offset: 2px` em `:focus-visible`).
  - Zero flash branco no arranque (`app-root:empty { min-height: 100vh; background-color: #02071a; }` + `<meta name="theme-color" content="#02071a">`).
  - Estilos `@media print` limpos em páginas de regras, contratos e documentação.
- **SEO & Semântica:**
  - Exactamente **1 `<h1>`** por página, sem saltos de nível (`h1 → h2 → h3`), zero headings em menus ou banners de cookies.
  - Títulos `<title>` padronizados com separador `| Angola Cables` (42–60 caracteres) e JSON-LD (`Organization`, `WebPage`, `BreadcrumbList`).
- **Media & Core Web Vitals:**
  - Preferir **WebP** (`< 300 KB`); *hero* em tag `<img>` com `fetchpriority="high"`, `decoding="sync"`, `srcset` e `sizes="100vw"` (não `background-image`).
  - Imagens abaixo da dobra com `loading="lazy"`, `decoding="async"`, `alt` descritivo (ou `alt=""` se decorativa) e dimensões intrínsecas (`width`/`height`).
  - Zero CDNs externos bloqueantes; assets e bibliotecas servidos localmente.
- **Idioma & Copy:**
  - Suporte trilingue (`PT`, `EN`, `FR`), português em **ortografia pré-AO90** (*infra-estrutura*, *directa*, *óptica*, *protecção*, *actividade*, *sector*, *projecto*, *acção*).

---

## 8. Mapeamento Directo para o Programa de Parceiros

| Secção / Fluxo do Programa de Parceiros | Padrão Equivalente do Portal ACSA |
| :--- | :--- |
| **Navegação principal** | *Obsidian-Glass Pill Navbar* com CTA primário **Tornar-se Parceiro** / **Entrar no Portal** |
| **Hero + Proposta de Valor** | *Command Hero* (`0 0 32px 32px`) + barra KPI escura sobreposta (`-54px`) com 4 indicadores do programa |
| **Níveis de Parceria (Tiers) & Benefícios** | *Floating Segmented Tab Switcher* opaco (`#050b22`) + grelha de 3 colunas com cartões `#ffffff` e linha ciano→índigo no destaque |
| **Candidatura / Registo de Oportunidades** | *Contact Command Deck* (2 colunas sobrepostas `-58px`: painel esquerdo escuro com passos de *onboarding* + painel direito branco com formulário) |
| **Regras do Programa, Guia & Políticas** | Layout editorial de 2 colunas (*sidebar sticky* com índice numerado + cartão documental + `@media print`) |
| **Recursos, Formação & Notícias** | Grelha editorial de 3 colunas (`border-radius: 20px`) com CTA centrado abaixo da grelha |
