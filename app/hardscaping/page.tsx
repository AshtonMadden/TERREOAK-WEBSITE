import Image from "next/image";
import Icon, { type IconName } from "../components/Icon";
import HardscapeCalculator from "./HardscapeCalculator";
import WarrantyBand from "../components/Warranty";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import StickyCta from "../components/StickyCta";
import { Band, BlogCta, Button, FaqList, PageHero, Tick } from "../components/ds";
import { CardsBand, FormBand, ProjectCards, ReviewsBand, SplitBand, StepsBand, TeamBand } from "../components/sections";
import { breadcrumbLd, faqLd, pageMeta } from "../lib/seo";
import { site } from "../lib/site";
import { faqs, jobberForm, projects, reviews, services, steps } from "./content";

const path = "/hardscaping";
const description =
  "Paving stone patios, retaining walls, walkways and steps in Calgary, built on a properly drained, compacted base so they stay level through freeze-thaw.";

export const metadata = pageMeta({
  title: "Hardscaping Calgary | Patios & Retaining Walls | TERREOAK",
  description,
  path,
  image: "/hardscaping/calgary-fire-pit-patio.jpg",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${site.url}${path}#service`,
      name: "Hardscaping",
      serviceType: "Patios, retaining walls, walkways and steps",
      description,
      url: `${site.url}${path}`,
      provider: { "@id": `${site.url}/#localbusiness` },
      areaServed: ["Calgary", "Okotoks", "Airdrie", "Cochrane", "Chestermere"].map((name) => ({ "@type": "City", name })),
    },
    {
      "@id": `${site.url}${path}#breadcrumb`,
      ...breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Landscaping", path: "/landscape-installs" },
        { name: "Hardscaping", path },
      ]),
    },
    { "@id": `${site.url}${path}#faq`, ...faqLd(faqs) },
  ],
};

const recentBuilds = [
  {
    src: "/hardscaping/calgary-fire-pit-patio.jpg",
    alt: "Aerial view of a curved paver patio with a round fire pit and boulder border in Calgary",
    label: "Fire pit patio",
  },
  {
    src: "/hardscaping/calgary-paver-patio.jpg",
    alt: "Two paver patios joined by a paver walkway and stepping stones, with new sod, in a Calgary backyard",
    label: "Paver patio and walkway",
  },
  {
    src: "/hardscaping/calgary-retaining-wall.jpg",
    alt: "Interlocking concrete block retaining wall with a cap, built by TERREOAK in Calgary",
    label: "Retaining wall",
  },
];

const trustPoints = ["8 years of experience", "Licensed & insured", "Professionally trained team"];

const whyUs: { icon: IconName; title: string; desc: string }[] = [
  { icon: "medal", title: "5-year workmanship warranty", desc: "If something we built fails because of how we built it, we come back and make it right." },
  { icon: "layers", title: "Built for freeze-thaw", desc: "We dig the base 10 inches deep on a typical project, or until we hit clay, then compact and grade it so the surface stays level." },
  { icon: "quote", title: "Fixed-price written quote", desc: "A clear, itemized quote before any work starts. You know what you’re getting and what it costs." },
  { icon: "shield", title: "Fully insured, WCB covered", desc: "$5M liability coverage and WCB Alberta in good standing on every job." },
  { icon: "camera", title: "Every stage photographed", desc: "A full photo record of what was built and how, including the base you’ll never see again." },
  { icon: "tape", title: "Free site visit", desc: "We walk the property, look at slope, drainage and soil, and talk through options. No charge." },
];

export default function HardscapingPage() {
  return (
    <main className="to-pavement to-flow overflow-x-clip">
      <JsonLd data={jsonLd} />

      <PageHero
        title={
          <>
            Calgary hardscapes <span className="block">built to last the north.</span>
          </>
        }
        lead="Patios, retaining walls, walkways, and steps installed with the base work that actually keeps things level after the ground freezes and thaws. Serving Calgary, Okotoks, Airdrie, Cochrane, and Chestermere."
        image="/hardscaping/calgary-fire-pit-patio.jpg"
        imageAlt="Aerial view of a curved paver patio with a round fire pit and boulder border, built by TERREOAK in Calgary"
        footer={
          <ul className="flex flex-col gap-x-10 gap-y-3 text-[1.1rem] font-medium text-fg sm:flex-row">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Tick />
                {point}
              </li>
            ))}
          </ul>
        }
      >
        <Button href="#hardscape-form">Request a proposal</Button>
        <Button href="#what-we-build" variant="quiet" className="bg-white/5 backdrop-blur-sm">
          See what we build
        </Button>
      </PageHero>

      <SplitBand
        title="What is hardscaping?"
        image="/hardscaping/calgary-paver-patio.jpg"
        imageAlt="Paver patios and walkway installed by TERREOAK in a Calgary backyard"
      >
        <p className="to-body">
          Hardscaping covers the permanent, non-living structures in your yard. Patios, retaining walls, walkways, steps, and borders. These are the pieces that give your outdoor space structure, function, and a finished look.
        </p>
        <p className="to-body">
          Done right, hardscaping adds real usable space to your property and holds its value for decades. Done wrong, it shifts, cracks, heaves, or falls apart within a few years because the base work was cut short.
        </p>
        <p className="to-body">
          In Calgary that happens a lot. Our freeze-thaw cycles are tough on anything installed without proper drainage and compaction underneath. We build to a standard that accounts for that from the start.
        </p>
      </SplitBand>

      <FormBand id="hardscape-form" title="Get a hardscape proposal" lead="Fill out the form and our team will get back to you with a detailed proposal." form={jobberForm}>
        <ul className="mt-8 grid gap-3 text-[1.1rem] font-medium text-fg">
          {["5.0 on Google", "Owner-operated", "Every job documented with photos"].map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Tick />
              {point}
            </li>
          ))}
        </ul>
      </FormBand>

      {/* PRICE CALCULATOR */}
      <Band id="calculator">
        <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="to-display to-h2">Hardscape price calculator</h2>
          <p className="to-body">Get a ballpark for a patio, walkway or other paved area in a few seconds. Drag the slider to the size and we’ll estimate the investment.</p>
        </div>
        <div className="mt-8 md:mt-12">
          <HardscapeCalculator />
        </div>
      </Band>

      {/* WHY CHOOSE US */}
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

      <CardsBand id="what-we-build" title="What we build" cards={services}>
        <Button href="#hardscape-form">Get a quote</Button>
      </CardsBand>

      {/* RECENT BUILDS */}
      {/* DEDICATED PAGES */}
      <Band>
        <h2 className="to-display to-h2">Explore by project</h2>
        <div className="mt-8 grid gap-3 md:mt-12 md:gap-5 lg:grid-cols-3">
          {[
            {
              href: "/hardscaping/paver-patios-artificial-turf",
              title: "Paver patios and artificial turf",
              desc: "Patio materials, fire pit patios, how the base is built, and where no-mow turf makes sense.",
              img: "/hardscaping/calgary-fire-pit-patio.jpg",
              alt: "Curved paver patio with a round fire pit in Calgary",
            },
            {
              href: "/hardscaping/retaining-walls",
              title: "Retaining walls",
              desc: "Why walls fail, what makes them last, permits and engineering, and what they cost.",
              img: "/hardscaping/calgary-retaining-wall.jpg",
              alt: "Interlocking block retaining wall in a Calgary yard",
            },
            {
              href: "/hardscaping/walkways-pathways",
              title: "Walkways and pathways",
              desc: "Paver walks, slab steppers and side-yard paths, with two real projects and what they cost.",
              img: "/Landscape web page pics/Techo-Bloc-paver-pathway.JPG",
              alt: "Large-format paver pathway beside a Calgary home",
            },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="to-card to-card-lift to-focus group flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={item.img} alt={item.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="to-display to-h3">{item.title}</h3>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">{item.desc}</p>
                <span className="mt-auto pt-6 text-[1.02rem] font-semibold text-accent">See the details</span>
              </div>
            </Link>
          ))}
        </div>
      </Band>

      <Band>
        <h2 className="to-display to-h2">Recent hardscape builds</h2>
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {recentBuilds.map((build) => (
            <figure key={build.src} className="to-card overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src={build.src} alt={build.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="p-5 text-[1.15rem] font-bold text-fg md:p-6 md:text-[1.2rem]">{build.label}</figcaption>
            </figure>
          ))}
        </div>
      </Band>

      {/* FEATURED PROJECTS */}
      <Band>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="to-display to-h2">Featured projects</h2>
          <Button href="/projects" variant="quiet">
            View all projects
          </Button>
        </div>
        <div className="mt-12">
          <ProjectCards projects={projects} />
        </div>
      </Band>

      <SplitBand
        title="Why the base work matters here"
        image="/Landscape web page pics/how-drainage-works.jpg"
        imageAlt="Diagram of how proper drainage and a compacted base work under a hardscape"
        imageSide="left"
        aspect="aspect-[3/2]"
        contain
      >
        <p className="to-body">
          Calgary’s winters are hard on hardscaping. The ground freezes and thaws multiple times through the season. When moisture gets trapped under a patio or behind a retaining wall and then freezes, it expands. That expansion heaves pavers, cracks surfaces, and shifts walls.
        </p>
        <p className="to-body">
          The fix is not better materials at the top. It is proper drainage and a solid compacted base underneath. We excavate to the right depth, use the right gravel, and make sure water has somewhere to go before anything goes down on top.
        </p>
        <p className="to-body">
          That is the difference between a patio that looks the same in year five as it did when we finished it, and one that you are calling someone to fix after two winters.
        </p>
        <p className="to-body">We serve Calgary and surrounding communities including Okotoks, Airdrie, Cochrane, and Chestermere.</p>
      </SplitBand>

      <WarrantyBand />

      <StepsBand title="How it works" steps={steps} />

      <TeamBand />

      <ReviewsBand title="What Calgary homeowners are saying" reviews={reviews} />

      {/* FAQ */}
      <Band>
        <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="to-display to-h2">Common questions</h2>
          <FaqList faqs={faqs} />
        </div>
      </Band>

      <BlogCta>
        <Button href="/blog/why-open-grade-base-for-paver-patios" variant="quiet">
          Why an open grade base?
        </Button>
      </BlogCta>

      <StickyCta targetId="hardscape-form" label="Start my project" />
    </main>
  );
}
