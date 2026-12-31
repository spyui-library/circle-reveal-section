"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }


const neutralArt = (tone = "#64748b", accent = "#cbd5e1") =>
  "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700"><rect width="900" height="700" fill="${tone}"/><circle cx="680" cy="130" r="95" fill="${accent}" opacity=".6"/><path d="M0 530 260 240 450 465 630 310 900 565V700H0Z" fill="${accent}" opacity=".7"/><rect x="100" y="80" width="240" height="26" rx="13" fill="#ffffff" opacity=".35"/></svg>`);

const DefaultBackground = () => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-background text-center px-4">
    <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
      Scroll to Expand
    </h2>
    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
      Keep scrolling down to expand the circular mask and reveal the hidden content underneath.
    </p>
  </div>
);

const DefaultReveal = () => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-foreground text-center px-4 relative">
    <img 
      src={neutralArt("#25344a", "#a5b7c9")} 
      alt="Reveal Background"
      className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
    />
    <div className="relative z-10">
      <h2 className="text-5xl md:text-7xl font-bold text-background mb-6">
        A New Perspective
      </h2>
      <p className="text-xl text-background/80 max-w-xl mx-auto">
        Through the circular mask, a completely different environment emerges, controlled entirely by your scroll position.
      </p>
    </div>
  </div>
);

export interface CircleRevealSectionProps {
  /** The content to reveal as the mask expands */
  revealContent?: React.ReactNode;
  /** The background/static content underneath */
  backgroundContent?: React.ReactNode;
  /** Optional container ref for useScroll */
  scrollContainerRef?: React.RefObject<any>;
  className?: string;
}

export function CircleRevealSection({
  revealContent = <DefaultReveal />,
  backgroundContent = <DefaultBackground />,
  scrollContainerRef,
  className,
}: CircleRevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: scrollContainerRef,
    // Start animating when the top of the container hits the center of viewport
    // End animating when the bottom of the container hits the bottom of viewport
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 -> 1) to a circle radius percentage (0% -> 150%)
  // 150% ensures the circle fully covers the corners of a wide screen
  const clipPathRadius = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(0% at 50% 50%)", "circle(150% at 50% 50%)"]
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-[200vh]", className)}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* Background Content */}
        <div className="absolute inset-0 z-0">
          {backgroundContent}
        </div>

        {/* Revealed Content with expanding circle mask */}
        <motion.div
          className="absolute inset-0 z-10 w-full h-full"
          style={{
            clipPath: clipPathRadius,
            WebkitClipPath: clipPathRadius,
          }}
        >
          {revealContent}
        </motion.div>
      </div>
    </div>
  );
}

export default CircleRevealSection;
