# Circle Reveal Section

A scroll-linked circular mask that reveals caller-provided content.

[Live Spy UI demo](https://spyui.online/blocks/circle-reveal-section)

![Rendered neutral showcase](preview.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/circle-reveal-section/circle-reveal-section
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/circle-reveal-section/main/r/circle-reveal-section.json
```

Or copy [the standalone source](components/circle-reveal-section.tsx) into your configured components directory and install:

```bash
npm install motion@15.0.4 clsx@2.1.1 tailwind-merge@3.7.3
```

## Usage

```tsx
import CircleRevealSection from "@/components/circle-reveal-section";

export default function Example() { return <CircleRevealSection />; }
```

Sample content and action destinations are illustrative; use your own production copy, authorized assets and links.

## Props and behavior

revealContent, backgroundContent, scrollContainerRef, className. Supply any React node as the reveal or static background.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
