"use client";

import { useState } from "react";

// Starting rate used for the ballpark. It is never shown on the page: visitors only see the
// estimated total. Projects over MAX square feet are bid individually, so the slider stops there.
const RATE = 40;
const MIN = 50;
const MAX = 1500;
const STEP = 25;

const money = (value: number) => `$${value.toLocaleString("en-CA")}`;

/** Ballpark calculator: drag the slider to a size, see a starting estimate. */
export default function HardscapeCalculator({ formId }: { formId: string }) {
  const [size, setSize] = useState(300);
  const atMax = size >= MAX;

  return (
    <div className="to-card grid gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-12">
      <div className="flex flex-col justify-center">
        <label htmlFor="hardscape-size" className="block text-lg font-semibold text-fg">
          How big is the area?
        </label>
        <p className="to-display mt-3 text-[2.6rem] leading-none text-fg tabular-nums md:text-[3.2rem]">
          {size.toLocaleString("en-CA")}
          {atMax ? "+" : ""} <span className="text-[1.2rem] font-medium text-muted">sq ft</span>
        </p>
        <input
          id="hardscape-size"
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          aria-valuetext={`${size} square feet`}
          className="mt-7 h-2 w-full cursor-pointer accent-[#ccea8d]"
        />
        <div className="mt-2 flex justify-between text-[0.95rem] text-muted">
          <span>{MIN} sq ft</span>
          <span>{MAX.toLocaleString("en-CA")} sq ft</span>
        </div>
        <p className="mt-5 text-[1rem] leading-relaxed text-muted">Not sure of the size? Multiply the length by the width in feet. A typical family patio is around 300 sq ft.</p>
      </div>

      <div className="flex flex-col justify-center rounded-[24px] bg-[#1d1f21] p-6 md:p-10" aria-live="polite">
        <p className="to-sub">Estimated investment</p>
        <p className="to-display mt-3 text-[2.6rem] leading-none text-accent tabular-nums md:text-[3.6rem]">
          <span className="mr-2 text-[1.2rem] font-medium text-muted md:text-[1.4rem]">from</span>
          {money(size * RATE)}
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          {atMax
            ? "Projects larger than 1,500 sq ft are priced individually, at a lower rate for the size. Request a quote and we’ll bid it properly."
            : "A starting point for a paved area of this size, installed. The final price depends on the product you choose."}
        </p>
        <a href={`#${formId}`} className="to-btn to-btn-primary mt-7 w-full sm:w-fit">
          Get an exact quote
        </a>
        <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
          This is a ballpark, not a quote. It covers patios, walkways and other paved areas, not retaining walls. Your price also depends on access and how much excavation and grading the site needs, and is confirmed in writing after a
          free site visit.
        </p>
      </div>
    </div>
  );
}
