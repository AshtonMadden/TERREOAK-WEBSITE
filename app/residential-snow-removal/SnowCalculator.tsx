"use client";

import { useState } from "react";

/**
 * Season pass price calculator for the snow removal page: a few questions about the property,
 * then a starting monthly rate. Every number lives in PRICES below, so a rate change is one edit.
 * Areas without a set price (backyard, corner lot and so on) are never guessed at: they are
 * listed on the estimate as "quoted with your pass" and priced by us after the form comes in.
 */
const PRICES = {
  /** Monthly rate for the pass, by what gets cleared. Driveway passes include the front sidewalk. */
  single: 189.99,
  double: 199.99,
  sidewalkOnly: 139.99,
  /** Ice melt subscription, per month. */
  iceMelt: 49.99,
  /** The season is billed as this many monthly payments. */
  months: 5,
  /** Saving when the season is paid in full upfront. */
  payInFullDiscount: 0.1,
};

type Scope = "driveway" | "sidewalk";
type Size = "single" | "double" | "large";
type Payment = "monthly" | "full";

const sizes: { id: Size; label: string; hint: string }[] = [
  { id: "single", label: "Single", hint: "One car wide" },
  { id: "double", label: "Double", hint: "Two cars wide" },
  { id: "large", label: "Triple or larger", hint: "Three cars wide, extra long or an RV pad" },
];

const surfaces = ["Concrete", "Asphalt", "Paving stone", "Exposed aggregate", "Gravel"];

const extras = [
  { id: "corner", label: "Corner lot sidewalk", hint: "The city sidewalk along the side of your lot" },
  { id: "back-path", label: "Backyard path or patio", hint: "A path to the back door, gate or garage" },
  { id: "steps", label: "Front steps and landing", hint: "Steps, porch or a raised entry" },
  { id: "deck", label: "Deck", hint: "Cleared so the weight doesn’t build up" },
  { id: "back-pad", label: "Back lane parking pad", hint: "A pad or garage apron off the alley" },
  { id: "windrow", label: "City plow windrows", hint: "The ridge the plow leaves across your driveway" },
];

const money = (value: number) => `$${value.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const stepTitles = ["What do you need cleared?", "Tell us about your driveway", "Any other areas?", "Ice melt and payment"];

function Choice({ selected, onClick, label, hint, type = "radio" }: { selected: boolean; onClick: () => void; label: string; hint?: string; type?: "radio" | "checkbox" }) {
  return (
    <button
      type="button"
      role={type}
      aria-checked={selected}
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-[18px] border-2 p-4 text-left transition-colors md:p-5 ${
        selected ? "border-[#ccea8d] bg-[#ccea8d]/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 ${type === "radio" ? "rounded-full" : "rounded-[7px]"} ${
          selected ? "border-[#ccea8d] bg-[#ccea8d]" : "border-white/40"
        }`}
      >
        {selected && (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="#1d1f21" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5 6.5 11.5 12.5 5" />
          </svg>
        )}
      </span>
      <span>
        <span className="block text-[1.08rem] font-semibold leading-snug text-fg">{label}</span>
        {hint && <span className="mt-1 block text-[0.98rem] leading-snug text-muted">{hint}</span>}
      </span>
    </button>
  );
}

export default function SnowCalculator({ formId }: { formId: string }) {
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState<Scope>("driveway");
  const [size, setSize] = useState<Size>("double");
  const [surface, setSurface] = useState(surfaces[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [iceMelt, setIceMelt] = useState(false);
  const [payment, setPayment] = useState<Payment>("monthly");
  const [copied, setCopied] = useState(false);

  // Sidewalk-only passes skip the driveway questions.
  const steps = scope === "driveway" ? [0, 1, 2, 3] : [0, 2, 3];
  const position = steps.indexOf(step);
  const done = step === 4;

  const custom = scope === "driveway" && size === "large";
  const base = scope === "sidewalk" ? PRICES.sidewalkOnly : size === "single" ? PRICES.single : PRICES.double;
  const season = base * PRICES.months;
  const seasonInFull = season * (1 - PRICES.payInFullDiscount);
  const chosenExtras = extras.filter((extra) => picked.includes(extra.id));

  const passLabel =
    scope === "sidewalk" ? "Front sidewalk only" : `${sizes.find((s) => s.id === size)?.label} driveway and front sidewalk`;

  const go = (direction: 1 | -1) => {
    const next = steps[position + direction];
    setStep(next ?? (direction === 1 ? 4 : 0));
    setCopied(false);
  };

  const toggleExtra = (id: string) => setPicked((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  const summary = [
    `Season pass: ${passLabel}`,
    scope === "driveway" ? `Driveway surface: ${surface}` : null,
    chosenExtras.length ? `Other areas: ${chosenExtras.map((extra) => extra.label).join(", ")}` : null,
    `Ice melt subscription: ${iceMelt ? "Yes" : "No"}`,
    `Payment: ${payment === "full" ? "Pay in full" : `${PRICES.months} monthly payments`}`,
    custom ? "Estimate: custom quote needed" : `Estimate shown: from ${money(base)} a month`,
  ]
    .filter(Boolean)
    .join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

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
            <Choice selected={scope === "driveway"} onClick={() => setScope("driveway")} label="Driveway and front sidewalk" hint="The full season pass most homes choose" />
            <Choice selected={scope === "sidewalk"} onClick={() => setScope("sidewalk")} label="Front sidewalk only" hint="The city sidewalk and your front walk, no driveway" />
          </div>
        )}

        {step === 1 && (
          <>
            <p className="mt-6 text-[1.05rem] font-semibold text-fg">How wide is it?</p>
            <div role="radiogroup" aria-label="Driveway size" className="mt-3 grid gap-3 sm:grid-cols-3">
              {sizes.map((option) => (
                <Choice key={option.id} selected={size === option.id} onClick={() => setSize(option.id)} label={option.label} hint={option.hint} />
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
            <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">Pick anything you’d like added to your pass. Skip this step if it’s only the front.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {extras.map((extra) => (
                <Choice key={extra.id} type="checkbox" selected={picked.includes(extra.id)} onClick={() => toggleExtra(extra.id)} label={extra.label} hint={extra.hint} />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <p className="mt-6 text-[1.05rem] font-semibold text-fg">Add the ice melt subscription?</p>
            <div role="radiogroup" aria-label="Ice melt subscription" className="mt-3 grid gap-3 sm:grid-cols-2">
              <Choice selected={iceMelt} onClick={() => setIceMelt(true)} label={`Yes, add it for ${money(PRICES.iceMelt)} a month`} hint="Applied after each visit, up to 4 visits a month. Cancel anytime." />
              <Choice selected={!iceMelt} onClick={() => setIceMelt(false)} label="No thanks" hint="You can add it later in the season" />
            </div>
            <p className="mt-7 text-[1.05rem] font-semibold text-fg">How would you like to pay for the pass?</p>
            <div role="radiogroup" aria-label="Payment" className="mt-3 grid gap-3 sm:grid-cols-2">
              <Choice selected={payment === "monthly"} onClick={() => setPayment("monthly")} label={`${PRICES.months} monthly payments`} hint="Automatic payments through the season" />
              <Choice selected={payment === "full"} onClick={() => setPayment("full")} label="Pay in full" hint={`Save ${PRICES.payInFullDiscount * 100}% on the season`} />
            </div>
          </>
        )}

        {done && (
          <>
            <p className="to-sub">Your estimate is ready</p>
            <h3 className="to-display to-h3 mt-2">Next, reserve your spot on the route</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              Copy your answers and paste them into the sign-up form. We’ll confirm your exact rate the same day{chosenExtras.length || custom ? ", including the areas that need a look first" : ""}.
            </p>
            <pre className="mt-5 whitespace-pre-wrap rounded-[18px] bg-[#1d1f21] p-5 font-sans text-[1rem] leading-relaxed text-fg">{summary}</pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={copy} className="to-btn to-btn-quiet">
                {copied ? "Copied" : "Copy my answers"}
              </button>
              <a href={`#${formId}`} className="to-btn to-btn-primary">
                Reserve my pass
              </a>
            </div>
          </>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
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
        <p className="to-sub">Your season pass</p>
        {custom ? (
          <p className="to-display mt-3 text-[2rem] leading-tight text-accent md:text-[2.4rem]">Custom quote</p>
        ) : (
          <p className="to-display mt-3 text-[2.6rem] leading-none text-accent tabular-nums md:text-[3.2rem]">
            <span className="mr-2 text-[1.15rem] font-medium text-muted">from</span>
            {money(base)}
            <span className="ml-2 text-[1.15rem] font-medium text-muted">/ month</span>
          </p>
        )}
        <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
          {custom
            ? "Larger driveways are priced individually. Send us the details and we’ll have a rate for you the same day."
            : payment === "full"
              ? `${money(seasonInFull)} for the season when you pay in full, a saving of ${money(season - seasonInFull)}.`
              : `${PRICES.months} monthly payments, ${money(season)} for the season.`}
        </p>

        <dl className="mt-6 grid gap-3 border-t border-white/10 pt-6 text-[1.02rem]">
          <div className="flex justify-between gap-4">
            <dt className="text-fg">{passLabel}</dt>
            <dd className="shrink-0 tabular-nums text-muted">{custom ? "Quoted" : money(base)}</dd>
          </div>
          {chosenExtras.map((extra) => (
            <div key={extra.id} className="flex justify-between gap-4">
              <dt className="text-fg">{extra.label}</dt>
              <dd className="shrink-0 text-muted">Quoted</dd>
            </div>
          ))}
          {iceMelt && (
            <div className="flex justify-between gap-4">
              <dt className="text-fg">Ice melt subscription</dt>
              <dd className="shrink-0 tabular-nums text-muted">{money(PRICES.iceMelt)}</dd>
            </div>
          )}
        </dl>

        {chosenExtras.length > 0 && <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">Areas marked “Quoted” depend on their size, so we price them with your pass after you sign up.</p>}
        {iceMelt && <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">Ice melt is billed monthly on its own and can be cancelled anytime.</p>}

        <p className="mt-auto pt-6 text-[0.92rem] leading-relaxed text-muted">All pricing is a starting point and subject to change. Your rate is confirmed in writing before the season starts.</p>
      </div>
    </div>
  );
}
