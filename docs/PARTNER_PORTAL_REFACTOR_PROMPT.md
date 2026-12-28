# Prompt Pronto a Colar — Refactoring do Site do Programa de Parceiros (Angola Cables)

Copie o bloco abaixo e cole-o directamente no repositório do site do **Programa de Parceiros**:

```markdown
Refactora o UI e a UX deste site do Programa de Parceiros para alinhar integralmente com o Design System actual do portal principal da Angola Cables ("Obsidian-Navy & Electric Cyan"), mantendo toda a lógica de negócio, rotas e integrações existentes.

## 1. Identidade Visual & Tokens Obrigatórios
Aplica a mesma paleta e linguagem visual do portal Angola Cables:
- Fundos escuros: `#02071a` (navy profundo / base de heroes), `#050d26` (navy principal), `#050b22` (tab switchers sólidos opacos), `#081844` (gradientes de cartões escuros), `#040921` (rodapé e drawer mobile).
- Acentos: `#28C1FD` (ciano eléctrico — destaques sobre escuro, ícones, badges, CTA primário), `#0ea5e9` (gradiente CTA), `#0284c7` (ciano editorial com contraste AA sobre fundos claros), `#6366f1` (apenas no filete luminoso superior de 2px).
- Superfícies claras: `#f4f7fb` (fundo das secções de leitura), `#ffffff` (cartões e formulários), `#0f172a` (títulos/texto principal), `#475569` (texto secundário), `rgba(5, 13, 38, 0.09)` (bordas subtis).
- Assinatura visual:
  - Heroes escuros com `border-radius: 0 0 32px 32px` (`24px` em mobile), imagem `<img object-fit: cover>` com scrim gradiente navy + halo radial ciano no canto superior esquerdo.
  - Filete luminoso superior de `2px` (`linear-gradient(90deg, transparent, #28C1FD, #6366f1, transparent)`) nos cartões principais, painéis de destaque e rodapé.
  - Sobreposição estrutural (`margin-top: -34px` a `-58px`) da barra KPI, tab switcher ou deck de candidatura sobre a base do hero.

## 2. Tipografia & Hierarquia
- Fonte principal: `Poppins` (pesos 400, 500, 600, 700, 800) com `Sora` opcional para acentos técnicos.
- Escala fluida com `clamp()`:
  - `<h1>` hero: `clamp(1.85rem, 4.2vw, 3.25rem)`, peso `800`, `line-height: 1.12–1.15`, `letter-spacing: -0.025em`, `text-wrap: balance` (sem `<br />` forçados).
  - `<h2>` secção: `clamp(1.5rem, 2.8vw, 2.25rem)`, peso `800`, `letter-spacing: -0.025em`.
  - Corpo: `0.95rem–0.98rem`, `line-height: 1.66–1.72`.
  - Kickers/eyebrows: `0.72rem–0.78rem`, peso `700–800`, `uppercase`, `letter-spacing: 0.08–0.09em`, sempre em `<p>` ou `<span>` (nunca `<h4>`).
- Hierarquia semântica rigorosa: exactamente 1 `<h1>` por página, sem saltos de nível (`h1 → h2 → h3`), zero headings dentro de menus ou banners de cookies.

## 3. Componentes & Padrões de UX
- **Navbar:** barra flutuante *Obsidian-Glass Pill* (`top: 14px`, `height: 68px`, `max-width: 1320px`, `border-radius: 999px`, `background: rgba(5, 11, 34, 0.92)`, `backdrop-filter: blur(10px)`), trilha central em cápsula e drawer lateral direito em mobile (`≤ 959px`).
- **Botões (sempre `border-radius: 999px`, sem `uppercase`):**
  - Primário: gradiente `#28C1FD → #0ea5e9`, texto `#02122b`, peso `700`.
  - Secundário sobre claro: gradiente `#050d26 → #081844`, borda `rgba(40, 193, 253, 0.35)`, texto `#ffffff` (transita para ciano no hover).
  - Ghost sobre escuro: `rgba(255, 255, 255, 0.08)`, borda `rgba(255, 255, 255, 0.2)`, texto `#ffffff`.
- **Tab Switchers (níveis de parceria, benefícios, soluções):** cápsula de fundo **sólido opaco `#050b22`**, borda `rgba(40, 193, 253, 0.28)`, scroll horizontal táctil sem barra visível, separador activo em gradiente ciano.
- **Grelhas & Cartões:** contentor `1260–1320px`, grelhas de 3 colunas (`gap: 20–24px`, `border-radius: 20px`, `height: 100%`), CTAs globais centrados abaixo da grelha.
- **Formulários (Candidatura de Parceiro / Registo de Oportunidades / Contacto):** deck de 2 colunas sobreposto ao hero (`margin-top: -58px`), com painel esquerdo escuro (passos de onboarding, benefícios rápidos ou contacto de canal) e painel direito branco (`border-radius: 24px`) com formulário limpo, inputs `border-radius: 10–12px` e links claros para Termos e Privacidade.
- **Documentação / Regras do Programa / Políticas:** layout editorial de 2 colunas com sidebar *sticky* (`290px`, índice numerado + navegação relacionada) à esquerda, cartão documental branco à direita e suporte `@media print`.
- **Rodapé:** *Obsidian-Glass* (`#060d26 → #040921`), filete luminoso superior de `2px`, grelha de 4 colunas e CTA pill.

## 4. Regras Estritas & Anti-Padrões a Evitar
- **Zero `border-left` decorativos (padrão típico de código gerado por IA):** nunca usar faixas laterais de destaque (`border-left: 2px/3px/4px solid ...`) em callouts, cartões, alertas, toasts, cabeçalhos ou itens activos de navegação. Usar sempre bordas uniformes subtis (`border: 1px solid ...`), contraste de superfície e hierarquia tipográfica. Só é aceitável `border-left` estrutural de `1px` em separadores de colunas/drawers ou em `<blockquote>`.
- **Performance & Media:** usar imagens WebP (`< 300 KB`), hero em `<img>` com `fetchpriority="high"` e `decoding="sync"` (não `background-image`), `loading="lazy"` + `decoding="async"` + dimensões intrínsecas nas imagens abaixo da dobra, zero CDNs externos bloqueantes.
- **Acessibilidade:** incluir *skip-link* (`Saltar para o conteúdo principal` → `<main id="main-content">`), `:focus-visible` em `#28C1FD`, `theme-color: #02071a`, fundo inicial escuro sem flash branco, e pausar animações contínuas fora do viewport / respeitar `prefers-reduced-motion`.
- **Ortografia & Copy:** adoptar ortografia portuguesa pré-AO90 (*infra-estrutura*, *directa*, *óptica*, *protecção*, *actividade*, *sector*, *projecto*, *acção*) e manter o copy alinhado com as directrizes institucionais da Angola Cables.

## 5. Modo de Execução
1. Faz primeiro uma auditoria breve da arquitectura, rotas, estilos e componentes actuais deste projecto e apresenta um plano por fases (1. Tokens & Shell global, 2. Homepage & Níveis de Parceria, 3. Formulários & Portal/Onboarding, 4. Páginas editoriais/regras, SEO e performance).
2. Executa a refactorização de forma incremental, validando o build sem erros nem avisos a cada fase.
```
