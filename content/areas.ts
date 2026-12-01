import type { PhotoKey } from "./images";
import type { ServiceSlug } from "./services";
import type { Faq } from "./faqs";

export type Area = {
  slug: string;
  name: string;
  region: string;
  photo: PhotoKey;
  /** Used in the italic-word heading for the local services section. */
  summary: string;
  intro: string[];
  neighborhoods: string[];
  services: { slug: ServiceSlug; note: string }[];
  projects: [string, string];
  projectsNote: string;
  review: string;
  faqs: Faq[];
};

export const areas: Area[] = [
  {
    slug: "hyde-park",
    name: "Hyde Park",
    region: "Central Austin",
    photo: "bungalow",
    summary: "Bungalows, foursquares and mid-century infill, some under historic review.",
    intro: [
      "Hyde Park's houses run from early bungalows near Shipe Park to 1960s infill closer to Guadalupe. Many have small closed kitchens, a single original bath and pier-and-beam floors that tell you where the plumbing has leaked.",
      "Parts of the neighborhood fall within a local historic district or have added design rules. We check your address before drawing anything that changes the outside of the house.",
    ],
    neighborhoods: ["Shipe Park area", "Avenue B through Avenue H", "Speedway corridor", "Hancock", "North Loop"],
    services: [
      { slug: "kitchen-remodeling", note: "Galley and closed-off kitchens, often reworked inside the existing footprint." },
      { slug: "bathroom-remodeling", note: "Adding storage and ventilation to compact original baths." },
      { slug: "home-additions", note: "Rear additions planned around lot limits, alleys and mature trees." },
      { slug: "design-consultation", note: "Feasibility studies where historic review may apply." },
    ],
    projects: ["hyde-park-galley-kitchen", "allandale-walnut-kitchen"],
    projectsNote: "A galley kitchen in the neighborhood, and an island kitchen a short drive north.",
    review: "dana-r",
    faqs: [
      { q: "Does my Hyde Park house need historic review?", a: "It depends on the address and on whether the work changes the exterior. Interior remodels often do not trigger it. We confirm your property's status with the city before design goes far." },
      { q: "Can you work on pier-and-beam floors?", a: "Yes. We check the crawlspace early, because leveling and joist repair should happen before cabinets and tile are measured." },
      { q: "Where do you stage materials on a narrow lot?", a: "We agree on a staging spot before work starts, schedule deliveries in smaller loads and keep sidewalks and neighbors' driveways clear." },
    ],
  },
  {
    slug: "tarrytown",
    name: "Tarrytown",
    region: "West Austin",
    photo: "cottage",
    summary: "Cottages and ranch houses on leafy lots between MoPac and Lake Austin.",
    intro: [
      "In Tarrytown, from the streets around Casis Elementary to the slopes near Reed Park, we often work in 1940s and 1950s houses that have been expanded at least once. The joins between eras are where the interesting problems hide.",
      "Large oaks and sloped lots shape what can be added. For interior work, the usual goal is a primary suite and kitchen that match how long people intend to stay.",
    ],
    neighborhoods: ["Casis area", "Reed Park", "Pemberton Heights", "Bryker Woods", "Deep Eddy"],
    services: [
      { slug: "bathroom-remodeling", note: "Primary suites with low-threshold showers and better daylight." },
      { slug: "kitchen-remodeling", note: "Reconnecting kitchens to dining rooms in earlier expansions." },
      { slug: "whole-home-renovation", note: "Making decades of additions read as one house." },
      { slug: "home-additions", note: "New space planned around oak root zones and grade changes." },
    ],
    projects: ["tarrytown-primary-bath", "allandale-walnut-kitchen"],
    projectsNote: "A primary bath in Tarrytown, plus a kitchen across MoPac in Allandale.",
    review: "martin-priya-s",
    faqs: [
      { q: "Can you add on near a large oak?", a: "Often, with care. Larger trees are protected in Austin, so we look at root zones early and may change the footprint or foundation type." },
      { q: "Our house has been added onto before. Is that a problem?", a: "Not by itself. We look for uneven floors, undersized framing and unpermitted work, then include any corrections in the scope so you see them up front." },
      { q: "Do you design for aging in place?", a: "Yes. Blocking for grab bars, wider clearances, low thresholds and better lighting can all be built in without making a room look clinical." },
    ],
  },
  {
    slug: "travis-heights",
    name: "Travis Heights",
    region: "South Austin",
    photo: "livingBeams",
    summary: "Hilly streets of bungalows and cottages just east of South Congress.",
    intro: [
      "Travis Heights climbs and drops between South Congress and I-35, around Little Stacy and Big Stacy parks. Houses here often sit on slopes, with pier-and-beam foundations and porches worth keeping.",
      "Most of our work in the neighborhood is about making older houses comfortable: systems, insulation, light and a kitchen that connects to the backyard.",
    ],
    neighborhoods: ["Little Stacy Park area", "Big Stacy Park area", "South River City", "Blunn Creek", "South Congress side streets"],
    services: [
      { slug: "whole-home-renovation", note: "Rewiring, releveling and one continuous floor." },
      { slug: "kitchen-remodeling", note: "Opening rear kitchens to decks and yards." },
      { slug: "bathroom-remodeling", note: "Careful waterproofing over older wood framing." },
      { slug: "home-additions", note: "Additions that handle slope and drainage properly." },
    ],
    projects: ["travis-heights-bungalow", "hyde-park-galley-kitchen"],
    projectsNote: "A full bungalow renovation here, and a compact kitchen in another older neighborhood.",
    review: "joanna-k",
    faqs: [
      { q: "Should we level the house before remodeling?", a: "If floors are noticeably out, yes. Leveling can shift doors and crack finishes, so it belongs at the start of the project." },
      { q: "How do slopes affect an addition?", a: "They influence foundation design, drainage and how far the floor sits above the yard. We review your survey and grade during feasibility." },
      { q: "Can original windows be saved?", a: "Often. We assess the sashes and sills and compare repair with replacement for comfort, upkeep and appearance." },
    ],
  },
  {
    slug: "zilker",
    name: "Zilker",
    region: "South Austin",
    photo: "livingTaupe",
    summary: "Small post-war houses near the park, many ready for a second bath or more room.",
    intro: [
      "Around Zilker Park, Barton Hills and the South Lamar side streets, we see compact post-war houses with one full bath and a kitchen that has outgrown its walls.",
      "Lot cover and drainage rules matter here, so the first question is often whether to rework the plan you have or build onto it.",
    ],
    neighborhoods: ["Barton Hills", "South Lamar side streets", "Bouldin Creek edge", "Toomey Road area", "Rabb Glen"],
    services: [
      { slug: "bathroom-remodeling", note: "Hall bath rebuilds and adding a second bath within the footprint." },
      { slug: "kitchen-remodeling", note: "More storage and a better path to the back door." },
      { slug: "home-additions", note: "Modest additions that respect cover limits." },
      { slug: "design-consultation", note: "Remodel-or-add studies before you commit." },
    ],
    projects: ["travis-heights-bungalow", "tarrytown-primary-bath"],
    projectsNote: "The closest examples to the work we usually do in Zilker.",
    review: "greg-t",
    faqs: [
      { q: "Can we fit a second bathroom without adding on?", a: "Sometimes, by borrowing a closet or reworking a hall. Drain location and venting decide it, so we check those before sketching." },
      { q: "How do impervious cover limits affect us?", a: "They cap how much of the lot can be covered by roofs, paving and other hard surfaces. An addition may mean removing some paving or building up." },
      { q: "Do festival weekends affect scheduling?", a: "Street access near Zilker Park can be restricted during large events, so we plan deliveries around the dates." },
    ],
  },
  {
    slug: "crestview",
    name: "Crestview",
    region: "North Central Austin",
    photo: "additionExterior",
    summary: "Mid-century ranch houses with good yards and modest original footprints.",
    intro: [
      "Crestview is full of 1950s ranch houses near Burnet Road and Woodrow Avenue. They are well proportioned and easy to love, and many are short one living space.",
      "Slab foundations are common, which makes where the plumbing already runs an important part of any layout.",
    ],
    neighborhoods: ["Woodrow Avenue", "Arroyo Seco", "Brentwood", "Burnet Road side streets", "Wooten edge"],
    services: [
      { slug: "home-additions", note: "Rear family rooms and primary suites that match the roofline." },
      { slug: "kitchen-remodeling", note: "Removing the wall between a ranch kitchen and living room." },
      { slug: "bathroom-remodeling", note: "Updating original tile baths on slab." },
      { slug: "whole-home-renovation", note: "New systems and finishes for original ranch houses." },
    ],
    projects: ["crestview-family-room-addition", "allandale-walnut-kitchen"],
    projectsNote: "A rear family room here, and a kitchen just west in Allandale.",
    review: "ben-carla-w",
    faqs: [
      { q: "Can you move plumbing on a slab?", a: "Yes, by cutting and patching the concrete. It adds work, so we show you layouts that keep drains in place alongside ones that move them." },
      { q: "What size addition fits a typical ranch lot?", a: "It varies with setbacks, cover limits, easements and trees. A feasibility review gives you a real number for your lot." },
      { q: "Will the new roof match?", a: "We match pitch, eaves and roofing as closely as materials allow, and show you elevations before permitting." },
    ],
  },
  {
    slug: "allandale",
    name: "Allandale",
    region: "North Central Austin",
    photo: "kitchenWalnut",
    summary: "Roomy ranch houses along the Shoal Creek side of north central Austin.",
    intro: [
      "Allandale's ranch houses, from Shoal Creek Boulevard over to Burnet Road, often have generous lots and kitchens that are walled off from family rooms.",
      "Families here tend to want open sightlines, island seating and places to put the everyday clutter. We design storage before we design doors.",
    ],
    neighborhoods: ["Shoal Creek Boulevard", "Northwest Park area", "Great Northern", "Rosedale edge", "Burnet Road west side"],
    services: [
      { slug: "kitchen-remodeling", note: "Wall removal, islands and planned storage." },
      { slug: "whole-home-renovation", note: "Flooring, systems and layout in one pass." },
      { slug: "bathroom-remodeling", note: "Hall baths that work for several kids." },
      { slug: "home-additions", note: "Primary suite additions off the back of the house." },
    ],
    projects: ["allandale-walnut-kitchen", "crestview-family-room-addition"],
    projectsNote: "An island kitchen here, and an addition next door in Crestview.",
    review: "nadia-f",
    faqs: [
      { q: "How do we know if a wall is load-bearing?", a: "We review the framing from the attic and bring in a structural engineer when needed. Guessing from the floor plan is not enough." },
      { q: "Can the new beam be hidden?", a: "Often it can be recessed into the attic for a flat ceiling. Spans, roof framing and ductwork decide whether that works." },
      { q: "What about flood-prone lots near the creek?", a: "Some properties near Austin creeks have floodplain rules that limit additions. We check mapping during feasibility." },
    ],
  },
  {
    slug: "round-rock",
    name: "Round Rock",
    region: "North of Austin",
    photo: "livingSectional",
    summary: "Established subdivisions and sloped lots, with a few walk-out basements.",
    intro: [
      "Our Round Rock work ranges from older homes near downtown to newer neighborhoods such as Teravista and Forest Creek, plus the streets along Brushy Creek.",
      "Builder-grade kitchens and baths from the 1990s and 2000s are common requests. A few sloped lots have walk-out basements, which are a project type of their own.",
    ],
    neighborhoods: ["Old Town and downtown", "Teravista", "Forest Creek", "Brushy Creek", "Stone Canyon"],
    services: [
      { slug: "basement-finishing", note: "Walk-out and partial basements, with water handled first." },
      { slug: "kitchen-remodeling", note: "Replacing builder layouts with better storage and light." },
      { slug: "bathroom-remodeling", note: "Primary baths with oversized tubs and tight showers." },
      { slug: "home-additions", note: "Added rooms, planned with HOA review." },
    ],
    projects: ["round-rock-basement-den", "crestview-family-room-addition"],
    projectsNote: "A walk-out basement in Round Rock, plus a single-story addition in north Austin.",
    review: "luis-g",
    faqs: [
      { q: "Are Round Rock permits different from Austin's?", a: "Yes. Addresses inside Round Rock city limits go through the city's own process, and some nearby addresses fall under other jurisdictions. We confirm which applies." },
      { q: "Do you work with HOA review?", a: "Yes. We prepare drawings and material details for your submittal and plan the schedule around the committee's timing." },
      { q: "Is there a travel fee?", a: "Round Rock is part of our regular service area. Anything that affects your quote is listed in writing." },
    ],
  },
  {
    slug: "cedar-park",
    name: "Cedar Park",
    region: "Northwest of Austin",
    photo: "kitchenTaupe",
    summary: "Newer homes where layouts are sound and finishes are ready for a change.",
    intro: [
      "In Cedar Park neighborhoods such as Buttercup Creek, Cypress Canyon and Twin Creeks, houses are younger. The structure is usually fine. The kitchens and primary baths are where they show their age.",
      "That makes targeted work worthwhile: keeping good cabinet boxes where we can, and spending on layout fixes, light and surfaces that last.",
    ],
    neighborhoods: ["Buttercup Creek", "Cypress Canyon", "Twin Creeks", "Ranch at Brushy Creek", "Anderson Mill West"],
    services: [
      { slug: "kitchen-remodeling", note: "Full remodels or door, counter and lighting updates." },
      { slug: "bathroom-remodeling", note: "Replacing garden tubs with larger showers." },
      { slug: "design-consultation", note: "Planning a sequence of updates over time." },
      { slug: "home-additions", note: "Covered patio conversions and added flex rooms." },
    ],
    projects: ["hyde-park-galley-kitchen", "tarrytown-primary-bath"],
    projectsNote: "A kitchen and a bath that show the approach we bring north.",
    review: "mei-l",
    faqs: [
      { q: "Our house is under 20 years old. Is a remodel worth it?", a: "It can be, if the layout or finishes are getting in your way. We will say so if a smaller update would solve the problem." },
      { q: "Do you handle HOA paperwork?", a: "We prepare the drawings and product information your HOA asks for. You or your HOA portal usually submit it." },
      { q: "Do you pull Cedar Park permits?", a: "Yes. We confirm whether your address is under the city or another jurisdiction, then file accordingly." },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
