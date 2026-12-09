"use client";

import { useState } from "react";
import Icon, { type IconName } from "../components/Icon";

/**
 * Season pass price calculator for the snow removal page: a few questions about the property,
 * then a starting monthly rate. The numbers follow the office pricing SOP ("RESIDENTIAL SNOW"):
 * a monthly rate card by driveway size, plus a square footage rate for extra areas. Every number
 * lives in PRICES below, so a rate change is one edit. The square footage rate itself is never
 * shown on the page: visitors only see the dollar amount it works out to.
 */
const PRICES = {
  /** Monthly rate and ice melt add-on, by what gets cleared. Driveway passes include the sidewalks. */
  sidewalk: { pass: 165, iceMelt: 39.99 },
  single: { pass: 185, iceMelt: 49.99 },
  double: { pass: 220, iceMelt: 49.99 },
  triple: { pass: 330, iceMelt: 69.99 },
  /** Extra areas: monthly rate per square foot, and the higher rate once the property passes LARGE_AT. */
  perSqFt: 0.3,
  perSqFtLarge: 0.4,
  /** Square feet the standard pass already covers. */
  standardSqFt: 700,
  /** Total square feet where the higher rate starts, and where we stop estimating and quote by hand. */
  largeAt: 2000,
  manualAt: 4000,
  /** Decks and stairs cost this much more than flat ground. */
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

const surfaces = ["Concrete", "Asphalt", "Paving stone", "Exposed aggregate", "Gravel"];

// Extra areas. "raised" ones (decks, stairs) carry the multiplier; ones without a size are quoted by us.
const extras: { id: string; label: string; hint: string; icon: IconName; raised?: boolean; start?: number }[] = [
  { id: "corner", icon: "cornerWalk", label: "Corner lot sidewalk", hint: "The city sidewalk along the side of your lot", start: 200 },
  { id: "back-path", icon: "backPath", label: "Backyard path or patio", hint: "A path to the back door, gate or garage", start: 100 },
  { id: "steps", icon: "stairs", label: "Front steps and landing", hint: "Steps, porch or a raised entry", raised: true, start: 50 },
  { id: "deck", icon: "deck", label: "Deck", hint: "Cleared so the weight doesn’t build up", raised: true, start: 150 },
  { id: "back-pad", icon: "parkingPad", label: "Back lane parking pad", hint: "A pad or garage apron off the alley", start: 300 },
  { id: "windrow", icon: "windrow", label: "City plow windrows", hint: "The ridge the plow leaves across your driveway" },
];

const AREA_MIN = 25;
const AREA_MAX = 1000;
const AREA_STEP = 25;

/** Monthly cost of each chosen extra area, and the property's total square footage. */
function priceExtras(chosen: typeof extras, areas: Record<string, number>) {
  let total = PRICES.standardSqFt;
  const lines = chosen.map((extra) => {
    if (!extra.start) return { ...extra, sqft: 0, cost: null as number | null };
    const sqft = areas[extra.id] ?? extra.start;
    const atStandard = Math.max(0, Math.min(sqft, PRICES.largeAt - total));
    const cost = (atStandard * PRICES.perSqFt + (sqft - atStandard) * PRICES.perSqFtLarge) * (extra.raised ? PRICES.raisedMultiplier : 1);
    total += sqft;
    return { ...extra, sqft, cost };
  });
  return { lines, total };
}

const money = (value: number) => `$${value.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const stepTitles = ["What do you need cleared?", "Tell us about your driveway", "Any other areas?", "Want ice melt as well?"];

type ChoiceProps = {
  selected: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
  icon?: IconName;
  type?: "radio" | "checkbox";
  /** "stack" puts a large icon above the label, for the short side-by-side options. */
  layout?: "row" | "stack";
};

function Choice({ selected, onClick, label, hint, icon, type = "radio", layout = "row" }: ChoiceProps) {
  const stack = layout === "stack";
  return (
    <button
      type="button"
      role={type}
      aria-checked={selected}
      onClick={onClick}
      className={`group relative flex w-full grow rounded-[20px] border-2 transition-[border-color,background-color,transform] duration-200 active:scale-[0.99] ${
        stack ? "flex-col items-center gap-3 px-2 pb-5 pt-7 text-center" : "items-center gap-4 p-4 text-left md:p-5"
      } ${selected ? "border-[#ccea8d] bg-[#ccea8d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"}`}
    >
      {icon && <Icon name={icon} className={stack ? "h-16 w-16 md:h-20 md:w-20" : "h-12 w-12 md:h-14 md:w-14"} />}
      <span className={stack ? "" : "min-w-0 flex-1"}>
        <span className="block text-[1.08rem] font-semibold leading-snug text-fg">{label}</span>
        {hint && <span className="mt-1 block text-[0.98rem] leading-snug text-muted">{hint}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 transition-colors ${type === "radio" ? "rounded-full" : "rounded-[7px]"} ${
          selected ? "border-[#ccea8d] bg-[#ccea8d]" : "border-white/30"
        } ${stack ? "absolute right-3 top-3" : ""}`}
      >
        {selected && (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="#1d1f21" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5 6.5 11.5 12.5 5" />
          </svg>
        )}
      </span>
    </button>
  );
}

const included = ["Cleared at 1cm of snow", "Photo log after every visit", "Dispatch alert before we arrive", "Driveway marker picket"];

export default function SnowCalculator({ formId }: { formId: string }) {
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState<Scope>("driveway");
  const [size, setSize] = useState<Size>("double");
  const [surface, setSurface] = useState(surfaces[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [areas, setAreas] = useState<Record<string, number>>({});
  const [iceMelt, setIceMelt] = useState(false);

  // Sidewalk-only passes skip the driveway questions.
  const steps = scope === "driveway" ? [0, 1, 2, 3] : [0, 2, 3];
  const position = steps.indexOf(step);
  const done = step === 4;

  const tier = scope === "sidewalk" ? PRICES.sidewalk : PRICES[size];
  const chosenExtras = extras.filter((extra) => picked.includes(extra.id));

  // Price each sized extra area. Footage is counted on top of what the standard pass covers,
  // and anything past PRICES.largeAt in total is charged at the higher rate.
  const { lines: extraLines, total: totalSqFt } = priceExtras(chosenExtras, areas);
  const custom = totalSqFt > PRICES.manualAt;
  const hasQuoted = extraLines.some((line) => line.cost === null);
  const base = tier.pass + extraLines.reduce((sum, line) => sum + (line.cost ?? 0), 0);
  // Shown as a ballpark: rounded to the nearest five dollars.
  const ballpark = Math.round(base / 5) * 5;

  const passLabel =
    scope === "sidewalk" ? "Sidewalks only" : `${sizes.find((s) => s.id === size)?.label} driveway and sidewalks`;

  const go = (direction: 1 | -1) => {
    const next = steps[position + direction];
    setStep(next ?? (direction === 1 ? 4 : 0));
  };

  const toggleExtra = (id: string) => setPicked((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  return (
    <div className="to-card grid gap-8 p-5 md:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
      {/* QUESTIONS */}
      <div>
        {!done && (
          <>
            <div className="flex gap-1.5" aria-hidden="true">
              {steps.map((id, i) => (
                <span key={id} className={`h-1.5 flex-1 rounded-full ${i <= position ? "bg-[#ccea8d]" : "bg-white/15"}`} />
              ))}
            </div>
            <p className="to-sub mt-5">
              Step {position + 1} of {steps.length}
            </p>
            <h3 className="to-display to-h3 mt-2">{stepTitles[step]}</h3>
          </>
        )}

        {step === 0 && (
          <div role="radiogroup" aria-label={stepTitles[0]} className="mt-6 grid gap-3">
            <Choice selected={scope === "driveway"} onClick={() => setScope("driveway")} icon="drivewayWalk" label="Driveway and sidewalks" hint="The full season pass most homes choose" />
            <Choice selected={scope === "sidewalk"} onClick={() => setScope("sidewalk")} icon="walkOnly" label="Sidewalks only" hint="For lane homes: the city sidewalk and your front walk, no driveway" />
          </div>
        )}

        {step === 1 && (
          <>
            <p className="mt-6 text-[1.05rem] font-semibold text-fg">How wide is it?</p>
            <div role="radiogroup" aria-label="Driveway size" className="mt-3 grid grid-cols-3 gap-2 md:gap-3">
              {sizes.map((option) => (
                <Choice key={option.id} layout="stack" icon={option.icon} selected={size === option.id} onClick={() => setSize(option.id)} label={option.label} hint={option.hint} />
              ))}
            </div>
            <p className="mt-7 text-[1.05rem] font-semibold text-fg">What is it made of?</p>
            <div role="radiogroup" aria-label="Driveway surface" className="mt-3 flex flex-wrap gap-2">
              {surfaces.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={surface === option}
                  onClick={() => setSurface(option)}
                  className={`rounded-full border-2 px-4 py-2.5 text-[1rem] font-semibold transition-colors ${
                    surface === option ? "border-[#ccea8d] bg-[#ccea8d] text-[#1d1f21]" : "border-white/15 text-fg hover:border-white/40"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">The surface doesn’t change your rate. It tells the crew which tools to bring.</p>
          </>
        )}

        {step === 2 && (
          <>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">Pick anything you’d like added to your pass, then set roughly how big it is. Skip this step if it’s only the front.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {extras.map((extra) => {
                const selected = picked.includes(extra.id);
                const sqft = areas[extra.id] ?? extra.start ?? 0;
                return (
                  <div key={extra.id} className="flex flex-col">
                    <Choice type="checkbox" icon={extra.icon} selected={selected} onClick={() => toggleExtra(extra.id)} label={extra.label} hint={extra.hint} />
                    {selected && extra.start && (
                      <div className="px-1 pb-2 pt-3">
                        <label htmlFor={`area-${extra.id}`} className="flex justify-between text-[0.98rem] text-muted">
                          <span>About how big?</span>
                          <span className="font-semibold tabular-nums text-fg">
                            {sqft}
                            {sqft >= AREA_MAX ? "+" : ""} sq ft
                          </span>
                        </label>
                        <input
                          id={`area-${extra.id}`}
                          type="range"
                          min={AREA_MIN}
                          max={AREA_MAX}
                          step={AREA_STEP}
                          value={sqft}
                          onChange={(e) => setAreas((all) => ({ ...all, [extra.id]: Number(e.target.value) }))}
                          aria-valuetext={`${sqft} square feet`}
                          className="mt-2 h-2 w-full cursor-pointer accent-[#ccea8d]"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">Not sure of the size? Multiply the length by the width in feet. A 4 ft wide path that runs 25 ft is 100 sq ft. A rough guess is fine, we measure it properly before your rate is confirmed.</p>
          </>
        )}

        {step === 3 && (
          <>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">A monthly add-on that keeps your driveway and walks from icing over between snowfalls.</p>
            <div role="radiogroup" aria-label="Ice melt subscription" className="mt-3 grid gap-3 sm:grid-cols-2">
              <Choice icon="iceMelt" selected={iceMelt} onClick={() => setIceMelt(true)} label={`Yes, add it for ${money(tier.iceMelt)} a month`} hint="Applied after each visit, up to 4 visits a month. Cancel anytime." />
              <Choice selected={!iceMelt} onClick={() => setIceMelt(false)} label="No thanks" hint="You can add it later in the season" />
            </div>
          </>
        )}

        {done && (
          <>
            <p className="to-sub">That’s your ballpark</p>
            <h3 className="to-display to-h3 mt-2">Next, get your exact rate</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              This gives you a general idea of the cost. Fill in the sign-up form and we’ll measure your property from a satellite image and send your exact monthly rate the same day.
            </p>
            <div className="mt-6">
              <a href={`#${formId}`} className="to-btn to-btn-primary">
                Get my exact rate
              </a>
            </div>
          </>
        )}

        {!done && (
          <p className="mt-7 flex items-center justify-between gap-3 rounded-[16px] bg-[#1d1f21] px-5 py-3.5 lg:hidden" aria-hidden="true">
            <span className="text-[0.98rem] text-muted">Your ballpark</span>
            <span className="to-display whitespace-nowrap text-[1.2rem] text-accent tabular-nums">{custom ? "Custom quote" : `~$${ballpark.toLocaleString("en-CA")} / month`}</span>
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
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
            <button type="button" onClick={() => setStep(0)} className="to-link text-[1rem]">
              Start again
            </button>
          )}
        </div>
      </div>

      {/* RUNNING ESTIMATE */}
      <div className="flex flex-col rounded-[24px] bg-[#1d1f21] p-6 md:p-9" aria-live="polite">
        <p className="to-sub">Your ballpark</p>
        {custom ? (
          <p className="to-display mt-3 text-[2rem] leading-tight text-accent md:text-[2.4rem]">Custom quote</p>
        ) : (
          <p className="to-display mt-3 text-[2.6rem] leading-none text-accent tabular-nums md:text-[3.2rem]">
            <span className="mr-2 text-[1.15rem] font-medium text-muted">around</span>
            {`$${ballpark.toLocaleString("en-CA")}`}
            <span className="ml-2 text-[1.15rem] font-medium text-muted">/ month</span>
          </p>
        )}
        <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
          {custom
            ? "A property this size is priced individually. Send us the details and we’ll have a rate for you the same day."
            : `Billed as ${PRICES.months} monthly payments, or pay for the season upfront and save ${PRICES.payInFullDiscount * 100}%.`}
        </p>

        <dl className="mt-6 grid gap-3 border-t border-white/10 pt-6 text-[1.02rem]">
          <div className="flex justify-between gap-4">
            <dt className="text-fg">{passLabel}</dt>
            <dd className="shrink-0 text-muted">{custom ? "Quoted" : "Included"}</dd>
          </div>
          {extraLines.map((line) => (
            <div key={line.id} className="flex justify-between gap-4">
              <dt className="text-fg">
                {line.label}
                {line.sqft > 0 && <span className="block text-[0.92rem] text-muted">about {line.sqft} sq ft</span>}
              </dt>
              <dd className="shrink-0 text-muted">{custom || line.cost === null ? "Quoted" : "Included"}</dd>
            </div>
          ))}
          {iceMelt && (
            <div className="flex justify-between gap-4">
              <dt className="text-fg">Ice melt subscription</dt>
              <dd className="shrink-0 tabular-nums text-muted">+ {money(tier.iceMelt)}</dd>
            </div>
          )}
        </dl>

        {(hasQuoted || custom) && <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">Anything marked “Quoted” needs a look first, so we price it with your pass after you sign up.</p>}
        {iceMelt && <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">Ice melt is billed monthly on its own and can be cancelled anytime.</p>}

        <div className="mt-auto pt-7">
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

        <p className="pt-6 text-[0.92rem] leading-relaxed text-muted">This is an estimate, not a quote. Your exact rate depends on the measured size of your property and how easy it is to reach, and is confirmed in writing before the season starts.</p>
      </div>
    </div>
  );
}
