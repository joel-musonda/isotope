# Isotope

Software that helps maintain other software.

Isotope is an experiment in AI-powered software maintenance: monitor applications, investigate failures, reproduce bugs, and propose fixes that can be verified through testing.

This repository contains the project's public site.

## The site

A small, monochrome light-mode site built with Vite, React and TypeScript. Warm paper background, IBM Plex Mono, hairline rules and restrained motion.

### Pages

| Route | Page |
| --- | --- |
| `#/` or `#/about` | About |
| `#/principles` | Principles |
| `#/research` | Research |

Routing is hash-based, so the built site can be served from any static host or subpath without rewrite rules.

### Navigation

A sticky, translucent navbar with the atom mark and wordmark on the left, and About / Principles / Research on the right. The current page gets a hairline underline. On mobile the links tighten and the wordmark collapses at very narrow widths.

### Research catalogue

Research is a catalogue of readings. Each card is a link containing:

- a local preview image,
- the reading's tag and type,
- the title,
- a short description,
- the author or source,
- a "Read ↗" cue.

Cards open in a new tab. Images are stored in `public/readings/`, shown in grayscale by default, and gain colour on hover.

Readings are defined in `src/content.ts`:

```ts
export const readings = [
  {
    title: "…",
    source: "…",
    tag: "…",
    kind: "…",
    url: "https://…",
    image: "/readings/….png",
    description: "…",
  },
];
```

To add one, append an entry and drop its image into `public/readings/`.

## Stack

- Vite
- React
- TypeScript
- IBM Plex Mono via `@fontsource/ibm-plex-mono`
- Plain CSS

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Project structure

```text
src/
  App.tsx              hash router, page titles and layout
  content.ts           site copy, principles and readings
  index.css            theme, layout and component styles
  components/
    Footer.tsx
    Logo.tsx
    Navbar.tsx
    PageHeader.tsx
    Reveal.tsx
  pages/
    About.tsx
    Principles.tsx
    Research.tsx
public/
  readings/            local preview images for the reading cards
```

## Design notes

- Palette: `#f6f5f1` paper, `#161616` ink, warm grey hairlines. No accent colours.
- Type: IBM Plex Mono throughout.
- Layout: a single 40rem column with a hairline rail, diamond and node details, and uppercase section labels.
- Motion: subtle fade-up on page headers and sections, disabled under `prefers-reduced-motion`.
- Accessibility: semantic headings, visible focus states and reduced-motion support.

## Image credits

Reading preview images in `public/readings/` are the social preview images or figures from their respective sources. They are used as thumbnails for cards that link back to the original reading. Rights remain with the original authors and publishers.

## License

See [LICENSE](LICENSE).
