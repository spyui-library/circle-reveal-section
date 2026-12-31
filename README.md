# Circle Reveal Section

A scroll-linked circular mask that reveals caller-provided content.

[Live Spy UI demo](https://spyui.online/blocks/circle-reveal-section)

![Rendered showcase with original media](preview-loaded.png)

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

function Scene({src,title,description}: {src:string;title:string;description:string}) {
  return <div className="relative grid h-full w-full place-items-center overflow-hidden text-center text-white">
    <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-black/30" />
    <div className="relative max-w-3xl px-8"><h2 className="mb-5 text-5xl font-bold md:text-7xl">{title}</h2><p className="text-lg md:text-xl">{description}</p></div>
  </div>;
}

export default function Example() {
  return <CircleRevealSection backgroundContent={<Scene src="/demo/circle-reveal-section/before.svg" title="Discover a new horizon" description="Scroll to reveal a new perspective." />} revealContent={<Scene src="/demo/circle-reveal-section/after.svg" title="A new perspective" description="An immersive landscape appears through the circular mask." />} />;
}
```

The illustrated previews use original demo-only media. Copy the included `public/demo/` folder into your project, or supply your own authorized image URLs and production links.

## Props and behavior

revealContent, backgroundContent, scrollContainerRef, className. Supply any React node as the reveal or static background.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
