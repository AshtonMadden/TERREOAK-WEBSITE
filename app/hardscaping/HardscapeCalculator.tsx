"use client";

import { useState } from "react";

// Average installed price for patios, walkways and other paved areas. Retaining walls are
// priced separately. Change the rate or the size limit here.
const RATE = 40;
const MIN = 50;
const MAX = 1500;
const presets = [
  { label: "Small patio", size: 150 },
  { label: "Family patio", size: 300 },
  { label: "Patio and walkway", size: 500 },
  { label: "Full backyard", size: 900 },
];

const money = (value: number) => `$${value.toLocaleString("en-CA")}`;

/** Ballpark calculator: square feet in, estimated investment out. */
export default function HardscapeCalculator() {
  const [text, setText] = useState("300");
  const parsed = Number.parseInt(text, 10);
  const size = Number.isFinite(parsed) ? Math.min(MAX, Math.max(0, parsed)) : 0;
  const tooBig = Number.isFinite(parsed) && parsed > MAX;
  const tooSmall = size > 0 && size < MIN;

  const set = (value: number) => setText(String(Math.min(MAX, Math.max(0, Math.round(value)))));

  return (
    <div className="to-card grid gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-12">
      <div>
        <label htmlFor="hardscape-size" className="block text-lg font-semibold text-fg">
          How big is the area?
        </label>
        <div className="mt-3 flex items-center gap-3">
          <input
            id="hardscape-size"
            type="number"
            inputMode="numeric"
            min={MIN}
            max={MAX}
            step={10}
            value={text}
            onChange={(e) => setText(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
            onBlur={() => set(size || MIN)}
            aria-describedby="hardscape-size-help"
            className="to-field !w-36 !bg-none !pr-4 text-2xl font-bold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span className="text-[1.1rem] text-muted">square feet</span>
        </div>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={10}
          value={Math.max(MIN, size)}
          onChange={(e) => set(Number(e.target.value))}
          aria-label="Area in square feet"
          className="mt-6 w-full accent-[#ccea8d]"
        />
        <div className="mt-1 flex justify-between text-[0.95rem] text-muted">
          <span>{MIN} sq ft</span>
          <span>{MAX.toLocaleString("en-CA")} sq ft</span>
        </div>
        <p id="hardscape-size-help" className="mt-4 min-h-[1.6rem] text-[1rem] text-muted" aria-live="polite">
          {tooBig
            ? `The calculator goes up to ${MAX.toLocaleString("en-CA")} sq ft. For anything larger, request a quote and we’ll price it properly.`
            : "Not sure? Multiply the length by the width in feet."}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => set(preset.size)}
              aria-pressed={size === preset.size}
              className={`to-focus rounded-full px-4 py-2 text-[0.98rem] font-medium transition-colors ${
                size === preset.size ? "bg-brand text-brand-deep" : "bg-white/[0.07] text-fg hover:bg-white/[0.12]"
              }`}
            >
              {preset.label} · {preset.size} sq ft
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-[24px] bg-[#1d1f21] p-6 md:p-10">
        <p className="to-sub">Estimated investment</p>
        <p className="to-display mt-3 text-[3rem] leading-none text-accent tabular-nums md:text-[4rem]" aria-live="polite">
          {size >= MIN ? money(size * RATE) : "—"}
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          {tooSmall
            ? `Enter at least ${MIN} sq ft to see an estimate.`
            : `Based on ${size > 0 ? size.toLocaleString("en-CA") : "your"} sq ft at our average of ${money(RATE)} per square foot, installed.`}
        </p>
        <a href="#hardscape-form" className="to-btn to-btn-primary mt-7 w-full sm:w-fit">
          Get an exact quote
        </a>
        <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
          This is a ballpark, not a quote. It covers patios, walkways and other paved areas, not retaining walls. Your price depends on the material, access, and how much excavation and grading the site needs, and is confirmed in
          writing after a free site visit.
        </p>
      </div>
    </div>
  );
}
