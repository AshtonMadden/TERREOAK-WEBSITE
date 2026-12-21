// The towns outside Calgary where we build landscapes, one page each at /landscaping/<slug>.
// Each town's page is written around what is different about building there, so the pages are
// not copies of each other. To add a town, add an entry here, then add its route to
// app/sitemap.ts and scripts/make-og-images.mjs.

export type Town = {
  slug: string;
  name: string;
  /** Where it is, to finish the sentence "<name> is ...". */
  where: string;
  hero: { image: string; alt: string };
  intro: { title: string; image: string; alt: string; paragraphs: string[] };
  /** What is different about landscaping in this town. */
  conditions: { title: string; lead: string; cards: { title: string; desc: string }[] };
  neighbourhoods: string[];
  /** Town-specific questions, shown ahead of the general ones. */
  faqs: { q: string; a: string }[];
};

export const towns: Town[] = [
  {
    slug: "okotoks",
    name: "Okotoks",
    where: "a short drive south of Calgary in the Sheep River valley",
    hero: { image: "/photos/fire-pit-patio-wide.jpg", alt: "Round paver patio with a stone fire pit and boulder seat wall, built by TERREOAK" },
    intro: {
      title: "A yard built for how Okotoks lives outside",
      image: "/photos/paver-patio-border.jpg",
      alt: "Paver patio with a contrasting border, built by TERREOAK",
      paragraphs: [
        "Okotoks is a town of backyards: young families, new builds and lots with room to do something with. We build the patios, walls, lawns and planting that turn a builder-grade yard into the place you spend your summer.",
        "It’s also a town that takes water seriously. Outdoor watering runs on a schedule through the growing season, so a landscape here should look good without leaning on the hose. We plan for that from the first sketch.",
      ],
    },
    conditions: {
      title: "What we plan for in Okotoks",
      lead: "The same clay and freeze-thaw as Calgary, with a few things that are particular to the town.",
      cards: [
        { title: "Water-wise planting", desc: "Drought-tolerant shrubs, perennials and grasses rated for Zone 3, grouped by how much water they need, so your beds get through a dry July on the Town’s watering schedule." },
        { title: "Less lawn, on purpose", desc: "Rock beds, mulch, pavers and artificial turf in the spots where grass struggles or where you’d rather not water at all. What lawn you keep is easier to look after." },
        { title: "New-build yards", desc: "Many Okotoks lots come graded to clay and nothing else. We bring in topsoil, set the final grade so water runs away from the house, and build from there." },
        { title: "Patios with a proper base", desc: "We excavate 10 inches down on a typical project, or until we hit clay, and build a compacted, drained base so the surface stays level through freeze-thaw." },
      ],
    },
    neighbourhoods: ["Cimarron", "Crystal Shores", "Crystal Ridge", "D’Arcy", "Drake Landing", "Air Ranch", "Sheep River", "Westmount", "Westridge", "Woodhaven", "Tower Hill", "Suntree"],
    faqs: [
      {
        q: "Can I still have a green lawn in Okotoks with the watering schedule?",
        a: "Yes. A lawn laid on proper topsoil and watered deeply on your scheduled days does well. What matters is the soil underneath and not overwatering in short bursts. New sod needs more water while it roots, so check the Town of Okotoks’ current rules for new lawns before we lay it. We can also reduce how much lawn you have, with rock beds, planting or artificial turf in the harder spots.",
      },
      {
        q: "What plants do well in Okotoks?",
        a: "Anything rated for Zone 3 that tolerates clay soil and dry spells. We lean on hardy shrubs, ornamental grasses and perennials that are proven in the Calgary area, and we group them by water needs so the whole bed can be looked after the same way.",
      },
    ],
  },
  {
    slug: "cochrane",
    name: "Cochrane",
    where: "west of Calgary in the Bow River valley, where the prairie meets the foothills",
    hero: { image: "/hardscaping/calgary-retaining-wall.jpg", alt: "Interlocking block retaining wall with a cap, built by TERREOAK" },
    intro: {
      title: "Landscaping that works with Cochrane’s hills",
      image: "/projects/retaining-wall/wall-with-cap.jpg",
      alt: "Long, straight block retaining wall with its cap being set, built by TERREOAK",
      paragraphs: [
        "Cochrane is built on hillsides. The views are the reason people move here, and the slopes are the reason so many yards go unused. A lot of our work in town is turning a grade you can’t stand on into level ground you can put a patio, a lawn or a fire pit on.",
        "That means retaining walls, steps and terraces done properly, with the base and drainage that keep them straight, and planting that can take the wind and the wildlife.",
      ],
    },
    conditions: {
      title: "What we plan for in Cochrane",
      lead: "Foothills yards ask more of a landscape than a flat city lot does.",
      cards: [
        { title: "Slopes and walkout lots", desc: "Retaining walls and terraces that turn a steep backyard into usable levels, with steps to connect them. Taller walls get reinforcement and drainage behind them, and we flag permit requirements at the quote." },
        { title: "Where the water goes", desc: "On a hillside, runoff from above ends up in your yard. We shape the grade and build drainage into walls and patios so water moves past the house instead of toward it." },
        { title: "Wind", desc: "Chinook winds are stronger out here. We choose plants that handle exposure, stake new trees properly, and use rock or heavier mulch in open beds so it stays where we put it." },
        { title: "Deer", desc: "Cochrane’s deer will eat a new garden to the ground. We plan beds around plants they tend to leave alone and tell you honestly which favourites they won’t." },
      ],
    },
    neighbourhoods: ["Sunset Ridge", "Fireside", "Heartland", "Riversong", "Riviera", "GlenEagles", "Heritage Hills", "Bow Ridge", "West Valley", "Jumping Pound Ridge", "The Willows", "Cochrane Heights"],
    faqs: [
      {
        q: "My Cochrane backyard is all slope. What can be done with it?",
        a: "More than most people expect. One or two retaining walls can turn a steep grade into level terraces for a patio, a lawn or planting, joined by steps. We measure the grade on the site visit and show you where the levels would sit. Walls over 1.2 metres generally need a permit, and we flag that at the quote stage so it’s part of the plan.",
      },
      {
        q: "Which plants hold up to the deer and wind in Cochrane?",
        a: "No plant is deer-proof, but plenty are low on their list, and many of those are also tough in the wind. We pick from Zone 3 shrubs, grasses and perennials that are proven in the foothills, and we’ll tell you which popular choices to skip.",
      },
    ],
  },
  {
    slug: "high-river",
    name: "High River",
    where: "south of Calgary on the Highwood River",
    hero: { image: "/photos/paver-patio-sod-aerial.jpg", alt: "Aerial view of a backyard with a new paver patio and freshly laid sod, built by TERREOAK" },
    intro: {
      title: "Built around where the water goes",
      image: "/photos/new-sod-backyard-paver-walk.jpg",
      alt: "Freshly laid sod and a paver walkway along a house, built by TERREOAK",
      paragraphs: [
        "High River sits low and flat beside the Highwood River, and anyone who has lived here a while knows that water is the first thing to think about in a yard. Grade and drainage decide whether a landscape lasts, long before the pavers or the plants do.",
        "So that’s where we start. We shape the ground so water leaves the house and the patio, build on a base that drains, and then put the lawn, beds and stonework on top of something that will stay put.",
      ],
    },
    conditions: {
      title: "What we plan for in High River",
      lead: "Flat prairie lots look simple. The details underneath are what matter.",
      cards: [
        { title: "Grading and drainage first", desc: "We set the grade so water runs away from the foundation and doesn’t pond in the yard, and fix low spots in the soil before anything is laid over them." },
        { title: "A base that drains", desc: "Patios and walkways go on a compacted, free-draining base, excavated 10 inches down on a typical project or until we hit clay, so water moves through instead of sitting under the stone and freezing." },
        { title: "Open prairie wind", desc: "There’s little to slow the wind here. We choose hardy Zone 3 plants, use rock or heavier mulch in exposed beds, and can add planting or a seat wall to shelter a patio." },
        { title: "Older yards and new ones", desc: "From mature lots near the centre of town that need a tired lawn or sunken path rebuilt, to new builds on the edge of town that are starting from bare clay." },
      ],
    },
    neighbourhoods: ["Montrose", "Hampton Hills", "Sunshine Meadows", "Vista Mirage", "Emerson Lake", "McLaughlin Meadows"],
    faqs: [
      {
        q: "Water pools in my High River yard. Can landscaping fix that?",
        a: "Usually, yes. Most pooling comes down to the grade: low spots, or ground that slopes toward the house. We regrade so water has somewhere to go, and build patios and paths on a base that drains. We look at where water sits and where it should go on the site visit, before recommending anything else.",
      },
      {
        q: "Is a paver patio a good idea on High River’s clay soil?",
        a: "Yes, as long as the base is right. Pavers handle freeze-thaw better than poured concrete because they can move slightly without cracking, and they can be lifted and relevelled if needed. The base and drainage underneath are what make the difference, which is why we don’t cut corners there.",
      },
    ],
  },
];

export const townBySlug = (slug: string) => towns.find((town) => town.slug === slug);
export const townPath = (slug: string) => `/landscaping/${slug}`;
