"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { PhotoKey } from "@/content/images";
import { Picture } from "./Picture";

/** A native range input drives the wipe, so touch, mouse and keyboard all work. */
export function BeforeAfter({ before, after }: { before: PhotoKey; after: PhotoKey }) {
  const [value, setValue] = useState(50);
  const label = "pointer-events-none absolute top-4 rounded-pill bg-ink/80 px-4 py-1 text-small font-medium text-white";

  return (
    <div className="relative aspect-portrait select-none overflow-hidden rounded-media sm:aspect-landscape lg:aspect-wide">
      <Picture photo={after} className="absolute inset-0" sizes="(min-width: 1280px) 80rem, 100vw" priority />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <Picture photo={before} className="absolute inset-0" sizes="(min-width: 1280px) 80rem, 100vw" priority />
      </div>
      <span className={`${label} left-4`}>Before</span>
      <span className={`${label} right-4`}>After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        aria-label="Compare before and after photos"
        aria-valuetext={`${value}% before, ${100 - value}% after`}
        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:w-11 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:appearance-none"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${value}%` }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-pill bg-white text-ink shadow-lift transition-[scale] peer-hover:scale-110 peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-terracotta peer-active:scale-95"
        style={{ left: `${value}%` }}
      >
        <MoveHorizontal className="size-5" strokeWidth={1.75} />
      </div>
    </div>
  );
}
