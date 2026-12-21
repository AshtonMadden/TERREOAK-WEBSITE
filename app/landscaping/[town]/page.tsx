import Link from "next/link";
import { notFound } from "next/navigation";
import Icon, { type IconName } from "../../components/Icon";
import JsonLd from "../../components/JsonLd";
import StickyCta from "../../components/StickyCta";
import WarrantyBand, { warranty } from "../../components/Warranty";
import { Band, Button, PageHero } from "../../components/ds";
import { CardsBand, FaqBand, FormBand, ProjectCards, ReviewsBand, SplitBand, StepsBand, serviceLd } from "../../components/sections";
import { jobberForm, projects, reviews, steps } from "../../hardscaping/content";
import { pageMeta } from "../../lib/seo";
import { site } from "../../lib/site";
import { townBySlug, townPath, towns } from "../towns";

// One page per town we build in outside Calgary, generated at build time. Anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => towns.map((town) => ({ town: town.slug }));

type Props = { params: Promise<{ town: string }> };

const describe = (name: string) =>
  `Landscaping in ${name}, Alberta: hardscaping, softscaping and full landscape installs built for local conditions. Free site visit and a fixed-price quote.`;

export async function generateMetadata({ params }: Props) {
  const town = townBySlug((await params).town);
  if (!town) return {};
  return pageMeta({
    title: `Landscaping ${town.name} | Hardscaping & Softscaping | TERREOAK`,
    description: describe(town.name),
    path: townPath(town.slug),
    image: town.hero.image,
  });
}

const services: { icon: IconName; title: string; href: string; desc: string; items: string[] }[] = [
  {
    icon: "pavers",
    title: "Hardscaping",
    href: "/hardscaping",
    desc: "The built parts of the yard, on a base that keeps them level.",
    items: ["Paving stone patios", "Retaining walls and seat walls", "Walkways, steps and paths", "Fire pit patios", "Artificial turf"],
  },
  {
    icon: "sprout",
    title: "Softscaping",
    href: "/softscapes",
    desc: "The living parts, chosen for the soil and the climate.",
    items: ["Sod installation", "Garden beds and planting", "Trees and shrubs", "Mulch and decorative rock", "Grading and topsoil"],
  },
  {
    icon: "spade",
    title: "Landscape installs",
    href: "/landscape-installs",
    desc: "A whole yard designed and built as one project.",
    items: ["Front and backyard builds", "New-build landscaping", "3D landscape design", "Landscape lighting", "Irrigation installation"],
  },
];

export default async function Page({ params }: Props) {
  const town = townBySlug((await params).town);
  if (!town) notFound();

  const { name } = town;
  const path = townPath(town.slug);
  const others = towns.filter((other) => other.slug !== town.slug);

  const faqs = [
    {
      q: `Do you do landscaping in ${name}?`,
      a: `Yes. ${name} is ${town.where}, and we take on hardscaping, softscaping and full landscape installs there. Every project starts with a free site visit and a detailed, fixed-price quote.`,
    },
    ...town.faqs,
    {
      q: `How much does landscaping cost in ${name}?`,
      a: `It depends on the size of the yard and what goes into it. As a guide, a basic sod installation typically runs $2,000 to $6,000, a paving stone patio $8,000 to $25,000 or more, and retaining walls start around $5,000. You get a fixed price in writing after the site visit, before any work begins.`,
    },
    warranty.faq,
    {
      q: `Do I need a permit for landscaping work in ${name}?`,
      a: `Most patios, paths, planting and sod don’t need one. Taller retaining walls and some grading work can. The rules are set by the Town of ${name}, so we check what applies to your project and tell you at the quote stage.`,
    },
  ];

  const jsonLd = serviceLd({
    path,
    name: `Landscaping in ${name}`,
    serviceType: "Landscaping, hardscaping and softscaping",
    description: describe(name),
    areas: [`${name}, Alberta`],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Landscape Installs", path: "/landscape-installs" },
      { name: `Landscaping in ${name}`, path },
    ],
    faqs,
  });

  return (
    <main className="to-pavement to-flow overflow-x-clip">
      <JsonLd data={jsonLd} />

      <PageHero title={`Landscaping in ${name}, Alberta.`} image={town.hero.image} imageAlt={town.hero.alt}>
        <Button href="#landscaping-form">Get a free quote</Button>
        <Button href="#services" variant="quiet" className="bg-white/5 backdrop-blur-sm">
          What we build
        </Button>
      </PageHero>

      <SplitBand title={town.intro.title} image={town.intro.image} imageAlt={town.intro.alt}>
        {town.intro.paragraphs.map((paragraph) => (
          <p key={paragraph} className="to-body">
            {paragraph}
          </p>
        ))}
      </SplitBand>

      <FormBand
        id="landscaping-form"
        title={`Get a landscaping quote in ${name}`}
        lead="Tell us about your yard and what you have in mind. We’ll book a free site visit and send a detailed written quote."
        form={jobberForm}
      >
        <p className="mt-6 text-[1.08rem] text-[#50565b]">
          Prefer to talk? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-[#005148] underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </FormBand>

      {/* SERVICES */}
      <Band id="services">
        <h2 className="to-display to-h2">Hardscaping, softscaping and landscape installs in {name}</h2>
        <p className="to-body mt-5">One crew for the whole yard, so the patio, the lawn and the planting are built to work together.</p>
        <div className="mt-8 grid gap-3 md:mt-12 md:gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="to-card flex flex-col p-6 md:p-8">
              <Icon name={service.icon} className="h-12 w-12 md:h-14 md:w-14" />
              <h3 className="to-display to-h3 mt-5">{service.title}</h3>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-muted">{service.desc}</p>
              <ul className="mt-5 grid gap-2.5 text-[1.05rem] text-fg">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <svg viewBox="0 0 16 16" className="mt-1.5 h-4 w-4 shrink-0" fill="none" stroke="#ccea8d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8.5 6.5 12 13 4.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <Link href={service.href} className="to-link text-[1.05rem]">
                  More about {service.title.toLowerCase()}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Band>

      <CardsBand id="local" title={town.conditions.title} lead={town.conditions.lead} cards={town.conditions.cards} columns={2} />

      {/* NEIGHBOURHOODS */}
      <Band>
        <div className="grid gap-x-20 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="to-display to-h2">Where we work in {name}</h2>
          <div>
            <p className="to-body">We take on projects across {name}, including:</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {town.neighbourhoods.map((area) => (
                <li key={area} className="rounded-full bg-white/[0.06] px-4 py-2 text-[1.02rem] text-fg">
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              Not on the list? We likely still come to you. We also build in{" "}
              {others.map((other, i) => (
                <span key={other.slug}>
                  <Link href={townPath(other.slug)} className="to-link">
                    {other.name}
                  </Link>
                  {i < others.length - 1 ? ", " : " "}
                </span>
              ))}
              and across{" "}
              <Link href="/landscape-installs" className="to-link">
                Calgary
              </Link>
              .
            </p>
          </div>
        </div>
      </Band>

      <WarrantyBand />

      <Band>
        <h2 className="to-display to-h2">Recent TERREOAK projects</h2>
        <p className="to-body mt-5">A look at the standard we build to, with what each project involved and what it cost.</p>
        <div className="mt-8 md:mt-12">
          <ProjectCards projects={projects} />
        </div>
      </Band>

      <StepsBand title="How it works" steps={steps} />

      <ReviewsBand title="What homeowners are saying" reviews={reviews} />

      <FaqBand title={`Landscaping in ${name}: FAQs`} faqs={faqs} />

      <StickyCta targetId="landscaping-form" label="Get a free quote" />
    </main>
  );
}
