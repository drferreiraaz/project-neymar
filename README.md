# Neymar — The Journey

Uma experiência narrativa e cinematográfica sobre a trajetória de Neymar Jr., construída com React, Vite, Tailwind CSS, GSAP/ScrollTrigger e Lucide React.

O site percorre sete momentos: hero, Santos (2009–2013), Barcelona (2013–2017), o interlúdio da Seleção Brasileira, PSG (2017–2023), Al-Hilal e o retorno ao Santos (2023–2025) e o capítulo aberto de 2026. Todo o conteúdo editorial fica em `src/data/`, separado da apresentação.

## Requisitos

- Node.js 20.19+ (recomendado: 22 ou superior)
- npm 10+

## Como executar

```bash
npm install
npm run dev
```

O Vite exibirá o endereço local (normalmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
npm run preview
```

O build é gerado em `dist/`.

### Otimização das imagens

As variantes WebP já estão versionadas em `public/images/opt/`. Para regenerá-las a partir dos JPEGs originais:

```bash
npm run optimize:images
```

## Estrutura

```
src/
  components/
    sections/       # Hero, capítulos, interlúdio e capítulo final
    ui/             # Figure, StatGrid, SectionHeading, Marquee, etc.
    Navbar.jsx
    Footer.jsx
    ScrollProgress.jsx
  data/
    site.js         # Todo o conteúdo editorial e referências de imagens
    images.js       # Metadados, alt text, créditos e posicionamento
    imageVariants.json
  hooks/
    useReducedMotion.js
    useScrollSpy.js
    useSectionReveal.js
  lib/
    accents.js
    gsap.js
    cn.js
  App.jsx
  main.jsx
  tailwind.css      # Apenas as diretivas do Tailwind
docs/
  image-sources.md  # Fontes, autores e licenças das fotografias
scripts/
  optimize-images.mjs
public/
  images/           # JPEGs originais + variantes WebP
  image-sources.md  # Cópia pública da documentação de créditos
```

## Acessibilidade e performance

- `prefers-reduced-motion` é respeitado em todas as animações GSAP e nas animações CSS (`motion-reduce`).
- Navegação por teclado, skip link, menu mobile com foco gerenciado, `aria-current`, `aria-expanded` e foco visível.
- Imagens com `alt` descritivo, `width`/`height`, `srcset` responsivo, `loading="lazy"` e `fetchpriority="high"` apenas no hero.
- O conteúdo não depende das animações para ser lido: as entradas usam `gsap.from` e todo o estado animado é revertido no cleanup. Com `prefers-reduced-motion`, os elementos são exibidos imediatamente.

## Fontes das imagens

As 18 fotografias são reais, de Neymar Jr., obtidas no Wikimedia Commons sob CC BY, CC BY-SA ou CC0. Autores, links e licenças estão em [`docs/image-sources.md`](docs/image-sources.md) e também no rodapé do site. Duas imagens têm resolução limitada (Al-Hilal 2023 e Santos 2025) e estão documentadas como candidatas a substituição futura.

## Publicação

Ao publicar, adicione `canonical` e `og:url` absolutos em `index.html` e troque as URLs relativas de `og:image`/`twitter:image` pelas do domínio final. O restante do build é estático e pode ser servido por qualquer host (Netlify, Vercel, Cloudflare Pages, GitHub Pages etc.).

## Observação

Projeto editorial independente, sem fins comerciais e sem vínculo oficial com Neymar Jr. ou com os clubes citados.
