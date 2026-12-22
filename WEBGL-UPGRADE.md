# Cachiluvia Soluções — Upgrade WebGL Dark Imersivo (Awwwards / Lusion)

Upgrade completo e **zero-dependências** (não precisa de `npm install` extra) para transformar o site num palco **Dark Imersivo + WebGL** compatível com TanStack Start SSR, Cloudflare Workers e toda a suíte Vitest existente.

## Ficheiros Adicionados
- `src/components/webgl/WebGLStage.tsx` — Palco WebGL GLSL persistente em ecrã inteiro (fluído orgânico obsidian + Klein Blue + Terracota angolana com especular 3D, grão cinematográfico, reacção ao cursor e ao scroll, pausa automática fora de foco e recuperação de perda de contexto).
- `src/components/webgl/WebGLMediaPlane.tsx` — Planos WebGL para os cartões de projecto (`SIGAV`, `KwanzaFiscal`, `Vendora`) com ondulação líquida ao passar o rato, aberração cromática subtil e inclinação pela velocidade de scroll (com fallback nativo `<img>` para mobile, SSR e reduced-motion).
- `src/components/webgl/EditorialPreloader.tsx` — Cortina editorial de abertura (`00 → 100%`) exibida uma vez por sessão.
- `src/components/webgl/SmoothScroll.tsx` — Medidor de progresso e velocidade de scroll em tempo real que alimenta os shaders WebGL + barra luminosa no topo.
- `src/components/webgl/SoundEngine.tsx` — Motor de som procedural via Web Audio API (ambiente harmónico subtil + micro-sons de hover/click, desligado por defeito até o utilizador activar no botão `SOM OFF / ON`).
- `src/components/webgl/Magnetic.tsx` — Física de atracção magnética para CTAs e botões principais.
- `src/styles/cachiluvia-webgl.css` — Tema completo **Dark Imersivo** (obsidian glass, logo invertido nítido em fundo escuro, tipografia marfim `#F3F0EA`, acentos Klein Blue `#3B5BFF` e Terracota `#EA5B33`).

## Ficheiros Actualizados
- `src/routes/__root.tsx` — Montagem do palco WebGL, preloader, barra de scroll, motor de som e classes dark imersivas.
- `src/routes/index.tsx` — Integração de `WebGLMediaPlane`, `Magnetic`, entrada cinética no hero e etiquetas contextuais de cursor (`VER CASO`, `EXPLORAR`, `SOLUÇÃO`, `ENVIAR`).
- `src/components/site/Layout.tsx` — Importação de `cachiluvia-webgl.css`.
- `src/components/site/CursorFollower.tsx` — Evolução para cursor contextual estilo Lusion com pill luminoso.

## Como Executar
1. Extraia o conteúdo sobre a pasta do seu projecto `modern-creative-portfolio` (ou abra directamente esta pasta).
2. Execute `npm run dev` (ou `npm run build` / `npm test`). Não é necessário instalar novos pacotes.
