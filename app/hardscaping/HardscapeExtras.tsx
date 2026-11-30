import Icon, { type IconName } from "../components/Icon";
import { Band } from "../components/ds";
import HardscapeCalculator from "./HardscapeCalculator";

const whyUs: { icon: IconName; title: string; desc: string }[] = [
  { icon: "medal", title: "5-year workmanship warranty", desc: "If something we built fails because of how we built it, we come back and make it right." },
  { icon: "layers", title: "Built for freeze-thaw", desc: "We dig the base 10 inches deep on a typical project, or until we hit clay, then compact and grade it so the surface stays level." },
  { icon: "quote", title: "Fixed-price written quote", desc: "A clear, itemized quote before any work starts. You know what you’re getting and what it costs." },
  { icon: "shield", title: "Fully insured, WCB covered", desc: "$5M liability coverage and WCB Alberta in good standing on every job." },
  { icon: "camera", title: "Every stage photographed", desc: "A full photo record of what was built and how, including the base you’ll never see again." },
  { icon: "tape", title: "Free site visit", desc: "We walk the property, look at slope, drainage and soil, and talk through options. No charge." },
];

/** The price calculator and the six "Why choose TERREOAK" squares, shared by the hardscaping pages. */
export default function HardscapeExtras({ formId }: { formId: string }) {
  return (
    <>
      <Band id="calculator">
        <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="to-display to-h2">Hardscape price calculator</h2>
          <p className="to-body">Get a ballpark for a patio, walkway or other paved area in a few seconds. Drag the slider to the size and we’ll estimate the investment.</p>
        </div>
        <div className="mt-8 md:mt-12">
          <HardscapeCalculator formId={formId} />
        </div>
      </Band>

      <Band id="why-terreoak">
        <h2 className="to-display to-h2">Why choose TERREOAK</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 md:gap-5 lg:grid-cols-3">
          {whyUs.map((item) => (
            <article key={item.title} className="to-card flex gap-4 p-5 md:block md:p-8">
              <Icon name={item.icon} className="h-11 w-11 md:h-14 md:w-14" />
              <div>
                <h3 className="to-display to-h3 md:mt-6">{item.title}</h3>
                <p className="mt-1.5 text-[1rem] leading-relaxed text-muted md:mt-3 md:text-[1.08rem]">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </Band>
    </>
  );
}
