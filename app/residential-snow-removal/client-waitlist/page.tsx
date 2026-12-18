import Image from "next/image";
import Icon, { type IconName } from "../../components/Icon";
import { Container } from "../../components/ds";
import { FormBand } from "../../components/sections";
import { pageMeta } from "../../lib/seo";
import { site } from "../../lib/site";
import { jobberForm } from "../content";

/**
 * Private waitlist page for current snow removal clients. It is not linked from anywhere on the
 * site, is left out of the sitemap and is marked noindex, so people only reach it from the link
 * we send them. Update NEXT_SEASON and OFFER when the offer changes.
 */
const NEXT_SEASON = "2027–2028";
const OFFER = "10% off";

const path = "/residential-snow-removal/client-waitlist";

export const metadata = pageMeta({
  title: "Client Waitlist for Next Winter | TERREOAK",
  description: `For current TERREOAK snow removal clients: save your spot for the ${NEXT_SEASON} season and get ${OFFER} your season pass.`,
  path,
  noindex: true,
});

const perks: { icon: IconName; title: string; text: string }[] = [
  { icon: "picket", title: "Your spot is held", text: "Join now and your place on next winter’s route is saved, before we take on anyone new." },
  { icon: "card", title: `${OFFER} your season`, text: `Our thank-you for coming back. It comes off your ${NEXT_SEASON} season pass, in place of the pay-upfront discount.` },
  { icon: "calendar", title: "Nothing to pay today", text: "We’ll confirm your rate and the details with you before the first snowfall." },
];

export default function Page() {
  return (
    <main className="to-pavement to-flow overflow-x-clip pt-36 md:pt-44">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="to-sub">For TERREOAK snow removal clients</p>
            <h1 className="to-display to-h1 mt-4 max-w-[18ch]">Your spot for next winter, with {OFFER}.</h1>
            <p className="to-body mt-6 max-w-[60ch]">
              Thanks for trusting us with your driveway this season. As a current client, you can save your spot on the route for {NEXT_SEASON} and get {OFFER} your season pass. Join the waitlist below to claim it.
            </p>
            <a href="#waitlist-form" className="to-btn to-btn-primary mt-8">
              Join the waitlist
            </a>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[36px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] lg:aspect-[4/5]">
            <Image
              src="/Snow Page web pics/TERREOAK-Snow-Picket.JPG"
              alt="A green TERREOAK snow picket beside a freshly cleared Calgary driveway"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-5">
          {perks.map((perk) => (
            <li key={perk.title} className="to-card flex gap-4 p-5 md:block md:p-8">
              <Icon name={perk.icon} className="h-11 w-11 md:h-14 md:w-14" />
              <div>
                <h2 className="to-display to-h3 md:mt-6">{perk.title}</h2>
                <p className="mt-1.5 text-[1rem] leading-relaxed text-muted md:mt-3 md:text-[1.1rem]">{perk.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <FormBand
        id="waitlist-form"
        title="Join the client waitlist"
        lead="Fill this in with the name and address we have on file for you. In the details, write “returning client” so we know to apply your discount."
        form={jobberForm}
      >
        <p className="mt-6 text-[1.08rem] text-[#50565b]">
          Prefer to talk? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-[#005148] underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <p className="mt-4 text-[0.98rem] text-[#50565b]">This offer is for current TERREOAK residential snow removal clients. It can’t be combined with the discount for paying your season upfront.</p>
      </FormBand>
    </main>
  );
}
