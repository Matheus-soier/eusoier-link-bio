<!-- bmad:context -->
<!-- Verified 2026-12-01 against c5759cd. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## eusoier-link-bio

Link na bio e portfólio pessoal do Matheus Soier (@eusoier), em matheussoier.com. Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4 e TypeScript, com npm. Uma página estática, sem backend e sem variáveis de ambiente. Planejamento e tickets do BMad ficam em `_bmad-output/`.

## Política

- O repositório é público no GitHub: nunca commite segredos nem dados pessoais ou de clientes, inclusive em `_bmad-output/`; segredo vai em variável de ambiente da Vercel.
- Nunca commite direto na `main`: trabalhe numa branch e abra PR.
- Trate merge na `main` como deploy: a Vercel publica a `main` em produção sozinha.

## Onde ficam as coisas

- Textos e links de perfil, educação, SINAPSE, parceiro e redes: edite só `lib/content.ts`, nunca o componente. Rótulos da interface (ex.: "Explorar", "Entrar na lista de espera", "SINAPSE School") ficam nos componentes de `components/site/`.
- A ordem dos itens vem dos arrays de `lib/content.ts`; o primeiro item de `education` vira o card de destaque do celular, com "Entrar na lista de espera". A ordem das seções fica em `app/page.tsx` (desktop) e `components/site/mobile-menu.tsx` (celular); confira os dois.
- Cores, fontes e classes de vidro: `app/globals.css`.
- Logo da SINAPSE: use `public/brand/sinapse-wordmark-official.svg`, o SVG oficial de sinapse.si (origem e SHA-256 no `README.md`); não desenhe outro.
- Cabeça que segue o ponteiro: os sprites de `public/head/` são fatiados por `lib/head-manifest.json` (colunas, tamanho e índices dos quadros), e `app/page.tsx` fixa a proporção `aspect-[960/860]`; troque os três juntos.

## Rodar e verificar

- Não há lint nem testes: verifique com `npx tsc --noEmit` e `npm run build`.

## Convenções fora do padrão

- Mantenha a página numa tela só, sem rolagem (`h-dvh w-screen overflow-hidden` em `app/page.tsx`); em desktop baixo, só as colunas laterais rolam.

<!-- /bmad:context -->
