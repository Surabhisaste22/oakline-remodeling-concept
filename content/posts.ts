import type { PhotoKey } from "./images";
import type { ServiceSlug } from "./services";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMinutes: number;
  cover: PhotoKey;
  service: ServiceSlug;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "kitchen-layout-on-a-slab",
    title: "Remodeling a kitchen on a slab: what is worth moving",
    excerpt: "Much of Austin sits on concrete. Here is how that changes the cost of a new layout.",
    date: "2026-11-10",
    readMinutes: 4,
    cover: "kitchenWood",
    service: "kitchen-remodeling",
    intro: "On a pier-and-beam house, a plumber can often reroute a drain from the crawlspace. On a slab, that drain is in concrete. This one fact should shape your early layout sketches.",
    sections: [
      { heading: "The sink is the *anchor*", body: ["Moving a sink a short distance along the same wall is usually manageable, because supply and vent lines can run inside the wall. Moving it to an island means trenching the slab for a new drain and finding a way to vent it.", "That can be well worth it. It should be a decision you make on purpose, with a layout that keeps the sink in place drawn beside it for comparison."] },
      { heading: "Gas and power are more *flexible*", body: ["Electrical runs through walls and attics, so adding island outlets still takes a path through the floor but little plumbing-style work. Gas lines may be able to route overhead, depending on the house and the rules that apply.", "Ventilation is the one to check early. A range on an island needs a hood and a duct that has somewhere to go."] },
      { heading: "Ask for two *drawings*", body: ["Ask your designer for one plan that keeps the plumbing and one that does what you really want. Compare how each one feels to cook in, then compare what each involves. Sometimes the second wins easily. Sometimes the first turns out to be nearly as good."] },
    ],
  },
  {
    slug: "living-at-home-during-a-remodel",
    title: "How to live at home during a remodel without losing your mind",
    excerpt: "A temporary kitchen, a clear route and an honest list of the days you should be somewhere else.",
    date: "2026-10-06",
    readMinutes: 4,
    cover: "livingSectional",
    service: "whole-home-renovation",
    intro: "Many families stay home through construction. It goes better when the inconvenient parts are planned and named before demolition.",
    sections: [
      { heading: "Set up the temporary *kitchen*", body: ["Choose a room near a sink if you can. Move the refrigerator, set out a microwave and one countertop appliance you rely on, and keep a bin for dishes headed to the wash.", "Pack the rest of the kitchen by how often you use it, and label the boxes on two sides."] },
      { heading: "Agree on routes and *hours*", body: ["Decide which door the crew uses, which bathroom they use and where children and pets will be. Ask what time work starts and what gets locked at the end of the day."] },
      { heading: "Know the days to *leave*", body: ["Floor sanding and finishing, long water shutoffs and some kinds of demolition are good days to be elsewhere. Ask for those dates as soon as the schedule exists, and ask to be told when they move."] },
    ],
  },
  {
    slug: "shower-waterproofing-questions",
    title: "Five questions to ask about shower waterproofing",
    excerpt: "Tile and grout are not what keeps water out. These questions find out what does.",
    date: "2026-08-18",
    readMinutes: 3,
    cover: "bathTravertine",
    service: "bathroom-remodeling",
    intro: "Grout absorbs water. The layer behind your tile is what protects the framing, and it is hidden for the life of the shower. Ask about it before it disappears.",
    sections: [
      { heading: "What system is being *used*?", body: ["Ask for the name of the membrane system and whether the drain, tapes and corners come from the same system. Mixing parts can create weak points."] },
      { heading: "Will it be flood *tested*?", body: ["A flood test plugs the drain and holds water in the pan for a set period. Ask how long it will sit and how the result is recorded."] },
      { heading: "How are niches, benches and valves *sealed*?", body: ["Corners and penetrations are common trouble spots. A good installer can walk you through each one."] },
      { heading: "Where does the water on the floor *go*?", body: ["The pan should slope to the drain under the tile as well as on top of it. Ask how the slope will be formed."] },
      { heading: "Can we see it before *tile*?", body: ["Ask for photos of the finished membrane, and keep them with your house records."] },
    ],
  },
  {
    slug: "addition-or-move-feasibility",
    title: "Before you sketch an addition, check these four limits",
    excerpt: "Setbacks, cover, trees and utilities can decide the shape of new space before design begins.",
    date: "2026-06-23",
    readMinutes: 4,
    cover: "roofFraming",
    service: "home-additions",
    intro: "It is easy to fall for a floor plan the lot cannot hold. Thirty minutes with your survey can save weeks of design on something that will not pass review.",
    sections: [
      { heading: "Setbacks and *easements*", body: ["Zoning sets how close you can build to each property line. Utility and drainage easements can restrict even more. Both usually appear on, or can be added to, a survey."] },
      { heading: "Lot cover *limits*", body: ["Austin limits how much of a lot can be covered by buildings and by hard surfaces overall. Rules differ by zoning and overlay, and they change, so confirm the current figures for your address."] },
      { heading: "Protected *trees*", body: ["Larger trees are protected in Austin. The limit is not just the trunk: the root zone can extend well into the area you hope to build on."] },
      { heading: "Utility *capacity*", body: ["A full electrical panel, an aging sewer line or an undersized air conditioner can add work you did not picture. Better to learn this during feasibility."] },
    ],
  },
  {
    slug: "choosing-counters-for-real-life",
    title: "Choosing counters for the way you actually cook",
    excerpt: "Lemon juice, hot pans and homework: how common surfaces hold up to each.",
    date: "2026-04-14",
    readMinutes: 3,
    cover: "kitchenNavy",
    service: "kitchen-remodeling",
    intro: "No counter does everything. The useful question is which kind of imperfection you can live with.",
    sections: [
      { heading: "Quartz: low *upkeep*", body: ["Engineered quartz is non-porous and does not need sealing. Its weak point is heat, so use a trivet. Many patterns are not suited to strong, constant sun outdoors."] },
      { heading: "Granite and quartzite: natural and *tough*", body: ["Both handle heat and scratches well, though no stone is damage proof. Porosity varies from slab to slab, so ask about sealing and test a sample."] },
      { heading: "Marble: beautiful, and it will *change*", body: ["Acids etch marble, sealed or not. Some people love the worn surface that develops. Put lemon juice on a sample overnight and see how you feel in the morning."] },
      { heading: "Wood: warm, with *chores*", body: ["Butcher block can be sanded and re-oiled. Keep standing water off it, especially around sinks."] },
    ],
  },
  {
    slug: "how-change-orders-should-work",
    title: "How a change order should work",
    excerpt: "Surprises happen in older houses. The paperwork around them should not be one.",
    date: "2026-02-03",
    readMinutes: 3,
    cover: "carpenter",
    service: "design-consultation",
    intro: "A change order is a written agreement to alter the scope, price or schedule of a project. Handled well, it protects both sides.",
    sections: [
      { heading: "What it should *say*", body: ["It should describe the change, explain why it is needed, give the price or credit, and state the effect on the finish date. Zero cost and zero delay are worth writing down too."] },
      { heading: "When you should *sign*", body: ["Before the work happens. The exception is an emergency such as an active leak, where stopping the damage comes first and the paperwork follows right away."] },
      { heading: "How to have *fewer*", body: ["Finish selections before construction, allow investigation during design and keep a contingency in your own budget for older houses. Late changes of mind are allowed, and they usually cost more than early ones."] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
