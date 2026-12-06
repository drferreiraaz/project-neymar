# NEYMAR — THE JOURNEY

A cinematic and interactive journey through **Neymar Jr.'s career**, exploring his evolution, clubs, achievements, and defining moments through visual storytelling, photography, and animations.

**Repository:** [github.com/drferreiraaz/project-neymar](https://github.com/drferreiraaz/project-neymar)

## About

NEYMAR — THE JOURNEY is a front-end project inspired by cinematic sports storytelling websites. It presents different chapters of Neymar Jr.'s career, combining editorial design, immersive imagery, and scroll-based animations.

The experience follows his journey from Santos to international football, highlighting the moments that shaped his career.

## Chapters

The experience is presented as seven on-page sections: the Hero/Prologue, five numbered chapters, and the Brasil/Seleção interlude. The site copy describes it as “uma história em sete capítulos”.

- **Prologue (Hero)** — The opening title sequence and entry point into the journey.
- **The Beginning** — Santos and the rise of a young talent.
- **The World Stage** — Barcelona, the MSN era, and international success.
- **Brasil** — Interlude celebrating the national team, its titles, and Neymar as Brazil's all-time top scorer.
- **The Superstar** — Paris Saint-Germain and a new chapter in his career.
- **The Journey Continues** — Al-Hilal and his return to Santos.
- **The Next Chapter** — A look at the next stage of his journey.

## Features

- Cinematic full-screen hero section.
- Scroll-based animations and transitions.
- Interactive career timeline.
- Parallax effects and image reveals.
- Responsive layout for desktop, tablet, and mobile.
- Mobile navigation with accessibility support.
- Reduced-motion support.
- Optimized images with responsive sources.
- Editorial typography and visual storytelling.

## Technologies

- React
- Vite
- JavaScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lucide React

## Project Structure

```text
project-neymar/
├── public/
│   ├── images/
│   └── image-sources.md
├── scripts/
│   └── optimize-images.mjs
├── src/
│   ├── components/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── App.jsx
│   ├── main.jsx
│   └── tailwind.css
├── docs/
│   └── image-sources.md
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8; validated with Node.js 24.18.0).
- npm `>=7` (the repository uses lockfile version 3; validated with npm 11.16.0).

### Installation

Clone the repository:

```bash
git clone https://github.com/drferreiraaz/project-neymar.git
```

Navigate to the project directory:

```bash
cd project-neymar
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs oxlint |
| `npm run optimize:images` | Generates optimized WebP variants from the source JPEGs and updates `src/data/imageVariants.json` |

## Photography and Credits

Photographs used in this project are sourced from Wikimedia Commons. Their respective authors, licenses, and original source links are documented in:

- `docs/image-sources.md`
- `public/image-sources.md`

Please refer to these files for image attribution and licensing information.

### Image limitations

Two photographs have known source limitations and are retained for editorial completeness:

- **Al-Hilal 2023** — the available photograph is 800×557 and contains a visible credit watermark.
- **Santos 2025** — the available photograph is distant and has limited visual detail.

These are current source limitations. They may be improved if better-verified, properly licensed photographs become available.

## Accessibility and Performance

The project includes accessibility and performance considerations, such as:

- Support for `prefers-reduced-motion`.
- Keyboard-accessible navigation.
- Descriptive image alternative text.
- Responsive image variants.
- Lazy loading for non-critical images.
- Optimized image delivery.

## Publication Configuration

The build intentionally leaves the following metadata pending until the production domain is chosen:

- Canonical URL (`<link rel="canonical">`).
- `og:url`.
- Absolute `og:image`.
- Absolute `twitter:image`.
- Absolute URL in the JSON-LD `Person` block.

The existing `og:image` and `twitter:image` are site-relative; all five should be made absolute for publication. No production domain is assumed in this repository.

## Project Status

**Completed — December 2026**

## Author

**Davi Ferreira**

- GitHub: [@drferreiraaz](https://github.com/drferreiraaz)
- Repository: [project-neymar](https://github.com/drferreiraaz/project-neymar)

---

This project was created for educational and portfolio purposes. It is an independent fan-made project and is not officially affiliated with Neymar Jr. or any football club.
