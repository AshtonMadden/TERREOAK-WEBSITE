"use client";

import { useState } from "react";
import Icon, { type IconName } from "../components/Icon";

/**
 * Season pass estimator for the snow removal page: a few taps about the property, then a ballpark
 * monthly rate. The numbers follow the office pricing SOP ("RESIDENTIAL SNOW"): a monthly rate
 * card by driveway size, plus a square footage rate for extra areas. Visitors are never asked to
 * measure anything: each extra area is priced at a typical size, and the exact rate is worked out
 * by us from the sign-up form. Every number lives in PRICES and `extras` below.
 */
const PRICES = {
  /** Monthly rate and ice melt add-on, by what gets cleared. Driveway passes include the sidewalks. */
  sidewalk: { pass: 165, iceMelt: 39.99 },
  single: { pass: 185, iceMelt: 49.99 },
  double: { pass: 220, iceMelt: 49.99 },
  triple: { pass: 330, iceMelt: 69.99 },
  /** Extra areas: monthly rate per square foot. Never shown on the page. */
  perSqFt: 0.3,
  /** Decks cost this much more than flat ground. */
  raisedMultiplier: 1.25,
  /** The season is billed as this many monthly payments. */
  months: 5,
  /** Saving when the season is paid in full upfront. */
  payInFullDiscount: 0.1,
};

type Scope = "driveway" | "sidewalk";
type Size = "single" | "double" | "triple";

const sizes: { id: Size; label: string; hint: string; icon: IconName }[] = [
  { id: "single", label: "Single", hint: "One car wide", icon: "garage1" },
  { id: "double", label: "Double", hint: "Two cars wide", icon: "garage2" },
  { id: "triple", label: "Triple", hint: "Three cars wide", icon: "garage3" },
];

// Extra areas, each priced at a typical size in square feet. One without a size is quoted by us.
// Front steps and the walk to the door are part of every pass, so they are not listed here.
const extras: { id: string; label: string; short: string; icon: IconName; raised?: boolean; typicalSqFt?: number }[] = [
  { id: "corner", icon: "cornerWalk", label: "Corner lot sidewalk", short: "Corner lot sidewalk", typicalSqFt: 200 },
  { id: "back-path", icon: "backPath", label: "Backyard path or patio", short: "Backyard path", typicalSqFt: 100 },
  { id: "deck", icon: "deck", label: "Deck", short: "Deck", raised: true, typicalSqFt: 150 },
  { id: "back-pad", icon: "parkingPad", label: "Back lane parking pad", short: "Back lane pad", typicalSqFt: 300 },
  { id: "windrow", icon: "windrow", label: "City plow windrows", short: "Plow windrows" },
];

const extraCost = (extra: (typeof extras)[number]) =>
  extra.typicalSqFt ? extra.typicalSqFt * PRICES.perSqFt * (extra.raised ? PRICES.raisedMultiplier : 1) : null;

const money = (value: number) => `$${value.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const stepTitles = ["What do you need cleared?", "How wide is your driveway?", "Any other areas?", "Want ice melt as well?"];

const included = ["Front steps and the walk to your door", "Cleared at 1cm of snow", "Photo log after every visit", "Dispatch alert before we arrive", "Driveway marker picket"];

type ChoiceProps = {
  selected: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
  icon?: IconName;
  type?: "radio" | "checkbox";
  /** "tile" puts the icon above the label, for short options that sit side by side. */
  layout?: "row" | "tile";
};

function Choice({ selected, onClick, label, hint, icon, type = "radio", layout = "row" }: ChoiceProps) {
  const tile = layout === "tile";
  return (
    <button
      type="button"
      role={type}
      aria-checked={selected}
      onClick={onClick}
      className={`relative flex w-full rounded-[18px] border-2 transition-[border-color,background-color,transform] duration-200 active:scale-[0.99] ${
        tile ? "flex-col items-center gap-2 px-2 pb-3.5 pt-5 text-center md:gap-3 md:pb-5 md:pt-7" : "items-center gap-3.5 p-3.5 text-left md:gap-4 md:p-5"
      } ${selected ? "border-[#ccea8d] bg-[#ccea8d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"}`}
    >
      {icon && <Icon name={icon} className={tile ? "h-12 w-12 md:h-[4.5rem] md:w-[4.5rem]" : "h-11 w-11 md:h-14 md:w-14"} />}
      <span className={tile ? "" : "min-w-0 flex-1"}>
        <span className="block text-[1rem] font-semibold leading-snug text-fg md:text-[1.08rem]">{label}</span>
        {hint && <span className="mt-0.5 block text-[0.92rem] leading-snug text-muted md:mt-1 md:text-[0.98rem]">{hint}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors md:h-6 md:w-6 ${type === "radio" ? "rounded-full" : "rounded-[6px]"} ${
          selected ? "border-[#ccea8d] bg-[#ccea8d]" : "border-white/30"
        } ${tile ? "absolute right-2 top-2 md:right-3 md:top-3" : ""}`}
      >
        {selected && (
          <svg viewBox="0 0 16 16" className="h-3 w-3 md:h-3.5 md:w-3.5" fill="none" stroke="#1d1f21" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5 6.5 11.5 12.5 5" />
          </svg>
        )}
      </span>
    </button>
  );
}

export default function SnowCalculator({ formId }: { formId: string }) {
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState<Scope>("driveway");
  const [size, setSize] = useState<Size>("double");
  const [picked, setPicked] = useState<string[]>([]);
  const [iceMelt, setIceMelt] = useState(false);

  // Sidewalk-only passes skip the driveway question.
  const steps = scope === "driveway" ? [0, 1, 2, 3] : [0, 2, 3];
  const position = steps.indexOf(step);
  const done = step === 4;

  const tier = scope === "sidewalk" ? PRICES.sidewalk : PRICES[size];
  const chosenExtras = extras.filter((extra) => picked.includes(extra.id));
  const hasQuoted = chosenExtras.some((extra) => extraCost(extra) === null);
  const base = tier.pass + chosenExtras.reduce((sum, extra) => sum + (extraCost(extra) ?? 0), 0);
  // Shown as a ballpark: rounded to the nearest five dollars.
  const ballpark = `$${(Math.round(base / 5) * 5).toLocaleString("en-CA")}`;

  const passLabel = scope === "sidewalk" ? "Sidewalks only" : `${sizes.find((s) => s.id === size)?.label} driveway and sidewalks`;

  const go = (direction: 1 | -1) => {
    const next = steps[position + direction];
    setStep(next ?? (direction === 1 ? 4 : 0));
  };

  const toggleExtra = (id: string) => setPicked((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  return (
    <div className="to-card grid gap-6 p-4 md:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
      {/* QUESTIONS */}
      <div className="flex flex-col">
        {!done && (
          <>
            <div className="flex gap-1.5" aria-hidden="true">
              {steps.map((id, i) => (
                <span key={id} className={`h-1.5 flex-1 rounded-full ${i <= position ? "bg-[#ccea8d]" : "bg-white/15"}`} />
              ))}
            </div>
            <p className="to-sub mt-4 md:mt-5">
              Step {position + 1} of {steps.length}
            </p>
            <h3 className="to-display to-h3 mt-1.5 md:mt-2">{stepTitles[step]}</h3>
          </>
        )}

        {step === 0 && (
          <div role="radiogroup" aria-label={stepTitles[0]} className="mt-4 grid gap-2.5 md:mt-6 md:gap-3">
            <Choice icon="drivewayWalk" selected={scope === "driveway"} onClick={() => setScope("driveway")} label="Driveway and sidewalks" hint="The full pass most homes choose" />
            <Choice icon="walkOnly" selected={scope === "sidewalk"} onClick={() => setScope("sidewalk")} label="Sidewalks only" hint="For lane homes with no front driveway" />
          </div>
        )}

        {step === 1 && (
          <div role="radiogroup" aria-label={stepTitles[1]} className="mt-4 grid grid-cols-3 gap-2 md:mt-6 md:gap-3">
            {sizes.map((option) => (
              <Choice key={option.id} layout="tile" icon={option.icon} selected={size === option.id} onClick={() => setSize(option.id)} label={option.label} hint={option.hint} />
            ))}
          </div>
        )}

        {step === 2 && (
          <>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-muted md:mt-3 md:text-[1.05rem]">Tap anything you’d like added, or skip this if it’s only the front.</p>
            <div className="mt-3 grid grid-cols-3 gap-2 md:mt-5 md:gap-3">
              {extras.map((extra) => (
                <Choice key={extra.id} layout="tile" type="checkbox" icon={extra.icon} selected={picked.includes(extra.id)} onClick={() => toggleExtra(extra.id)} label={extra.short} />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-muted md:mt-3 md:text-[1.05rem]">Applied after each visit, up to 4 visits a month, so nothing ices over between snowfalls. Cancel anytime.</p>
            <div role="radiogroup" aria-label="Ice melt subscription" className="mt-3 grid grid-cols-2 gap-2 md:mt-5 md:gap-3">
              <Choice layout="tile" icon="iceMelt" selected={iceMelt} onClick={() => setIceMelt(true)} label="Yes, add it" hint={`${money(tier.iceMelt)} a month`} />
              <Choice layout="tile" icon="snowflake" selected={!iceMelt} onClick={() => setIceMelt(false)} label="No thanks" hint="Add it later if you like" />
            </div>
          </>
        )}

        {done && (
          <>
            <p className="to-sub">That’s your ballpark</p>
            <h3 className="to-display to-h3 mt-1.5 md:mt-2">Next, get your exact rate</h3>
            <p className="mt-3 text-[1rem] leading-relaxed text-muted md:mt-4 md:text-[1.05rem]">
              Fill in the sign-up form and we’ll measure your property from a satellite image and send your exact monthly rate the same day.
            </p>
          </>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5 md:gap-3 md:pt-8">
          {(position > 0 || done) && (
            <button type="button" onClick={() => (done ? setStep(steps[steps.length - 1]) : go(-1))} className="to-btn to-btn-quiet">
              Back
            </button>
          )}
          {!done && (
            <button type="button" onClick={() => go(1)} className="to-btn to-btn-primary">
              {position === steps.length - 1 ? "See my estimate" : "Next"}
            </button>
          )}
          {done && (
            <a href={`#${formId}`} className="to-btn to-btn-primary">
              Get my exact rate
            </a>
          )}
          {/* Phones: the running price sits beside the buttons, and the full breakdown waits for the last screen. */}
          {!done && (
            <p className="ml-auto text-right leading-tight lg:hidden" aria-hidden="true">
              <span className="block text-[0.82rem] text-muted">around</span>
              <span className="to-display whitespace-nowrap text-[1.25rem] text-accent tabular-nums">
                {ballpark}
                <span className="text-[0.85rem] font-medium text-muted"> / mo</span>
              </span>
            </p>
          )}
        </div>
      </div>

      {/* ESTIMATE */}
      <div className={`flex-col rounded-[22px] bg-[#1d1f21] p-5 md:p-9 lg:flex ${done ? "flex" : "hidden"}`} aria-live="polite">
        <p className="to-sub">Your ballpark</p>
        <p className="to-display mt-2 text-[2.4rem] leading-none text-accent tabular-nums md:mt-3 md:text-[3.2rem]">
          <span className="mr-2 text-[1.1rem] font-medium text-muted">around</span>
          {ballpark}
          <span className="ml-2 text-[1.1rem] font-medium text-muted">/ month</span>
        </p>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-muted md:text-[1.02rem]">
          Billed as {PRICES.months} monthly payments, or pay for the season upfront and save {PRICES.payInFullDiscount * 100}%.
        </p>

        <dl className="mt-5 grid gap-2.5 border-t border-white/10 pt-5 text-[1rem] md:mt-6 md:gap-3 md:pt-6">
          <div className="flex justify-between gap-4">
            <dt className="text-fg">{passLabel}</dt>
            <dd className="shrink-0 text-muted">Included</dd>
          </div>
          {chosenExtras.map((extra) => (
            <div key={extra.id} className="flex justify-between gap-4">
              <dt className="text-fg">{extra.label}</dt>
              <dd className="shrink-0 text-muted">{extraCost(extra) === null ? "Quoted" : "Included"}</dd>
            </div>
          ))}
          {iceMelt && (
            <div className="flex justify-between gap-4">
              <dt className="text-fg">Ice melt, billed monthly</dt>
              <dd className="shrink-0 tabular-nums text-muted">+ {money(tier.iceMelt)}</dd>
            </div>
          )}
        </dl>
        {hasQuoted && <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">Anything marked “Quoted” needs a look first, so we price it with your pass.</p>}

        <div className="mt-auto hidden pt-7 lg:block">
          <p className="text-[0.98rem] font-semibold text-fg">Every pass includes</p>
          <ul className="mt-3 grid gap-2 text-[0.98rem] text-muted">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="#ccea8d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8.5 6.5 12 13 4.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="pt-4 text-[0.88rem] leading-relaxed text-muted md:pt-6 md:text-[0.92rem]">An estimate, not a quote. Your exact rate depends on the size of your property and is confirmed in writing before the season starts.</p>
      </div>
    </div>
  );
}
