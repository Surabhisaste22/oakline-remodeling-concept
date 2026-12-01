/** Sample reviews written for this concept site. None are from real customers. */
export type Review = {
  id: string;
  name: string;
  area: string;
  neighborhood: string;
  project: string;
  date: string;
  quote: string;
  /** Shorter pull used in the large testimonial switcher. */
  pull?: string;
};

export const reviews: Review[] = [
  {
    id: "dana-r", name: "Dana R.", area: "hyde-park", neighborhood: "Hyde Park", project: "Galley kitchen", date: "April 2026",
    quote: "We were sure we needed to bump out the back wall. Oakline showed us on paper why we didn't, and moving the dishwasher alone changed how mornings go. The temporary kitchen they set up in the dining room had a real counter, which mattered more than I expected.",
    pull: "We were sure we needed to bump out the back wall. Oakline showed us on paper why we didn't.",
  },
  {
    id: "martin-priya-s", name: "Martin and Priya S.", area: "tarrytown", neighborhood: "Tarrytown", project: "Primary bath", date: "February 2026",
    quote: "They showed us photos of the blocking behind the walls before tile went up, with measurements. That's the kind of thing we never would have known to ask for. The shower glass took an extra nine days, and they told us the day they found out.",
    pull: "They photographed what went behind the walls before the tile covered it. We never would have known to ask.",
  },
  {
    id: "luis-g", name: "Luis G.", area: "round-rock", neighborhood: "Round Rock", project: "Basement den", date: "November 2025",
    quote: "Another company wanted to start framing right away. Oakline wouldn't until the damp corner stayed dry through two storms. I was impatient then and I'm grateful now. It has been bone dry since.",
    pull: "They wouldn't frame a single wall until the damp corner stayed dry through two storms. I'm grateful now.",
  },
  {
    id: "joanna-k", name: "Joanna K.", area: "travis-heights", neighborhood: "Travis Heights", project: "Whole-home renovation", date: "September 2025",
    quote: "The Friday updates kept me sane. When they found a rotted joist under the dining room, I got photos, two repair options and a price before anyone touched it. We finished two weeks later than the first calendar, and I knew why at every step.",
    pull: "When they found a problem under the floor, I got photos, two options and a price before anyone touched it.",
  },
  {
    id: "ben-carla-w", name: "Ben and Carla W.", area: "crestview", neighborhood: "Crestview", project: "Family room addition", date: "June 2025",
    quote: "We lived at home the whole time. They didn't open our back wall until the new room was roofed, windowed and locked. The pecan got its own fence and, as far as we can tell, never noticed any of this.",
  },
  {
    id: "nadia-f", name: "Nadia F.", area: "allandale", neighborhood: "Allandale", project: "Kitchen with island", date: "March 2025",
    quote: "All three kids fit at the island with one seat to spare, and I can see them while I cook. The deep drawer for lunch containers is the unsung hero. One cabinet door arrived the wrong shade and was replaced without a debate.",
  },
  {
    id: "greg-t", name: "Greg T.", area: "zilker", neighborhood: "Zilker", project: "Hall bath", date: "July 2025",
    quote: "It's our only full bath, so I was nervous. They gave us the exact days the toilet would be out, which turned out to be two, and kept to it. Tile lines meet at the niche, which I check more often than is reasonable.",
  },
  {
    id: "mei-l", name: "Mei L.", area: "cedar-park", neighborhood: "Cedar Park", project: "Kitchen update", date: "December 2024",
    quote: "I asked about replacing everything. After looking inside the cabinets, they said the boxes were good and suggested new doors, counters and lighting. They also handled the drawings for our HOA.",
  },
  {
    id: "andre-m", name: "Andre M.", area: "hyde-park", neighborhood: "Hyde Park", project: "Design consultation", date: "August 2024",
    quote: "We paid for the design study and haven't built yet. Three layouts, each with the downsides written next to it. It stopped a six-month argument at our house about where the pantry should go.",
  },
  {
    id: "rachel-o", name: "Rachel O.", area: "tarrytown", neighborhood: "Tarrytown", project: "Powder room and laundry", date: "May 2024",
    quote: "Small job, same attention. Shoes off or covers on every single day, and the crew vacuumed before leaving. The change order for moving the washer box was written up and signed before they did it.",
  },
  {
    id: "kevin-d", name: "Kevin D.", area: "round-rock", neighborhood: "Round Rock", project: "Primary suite bath", date: "January 2024",
    quote: "The itemized quote made it easy to cut floor heat and keep the better vanity. A slow leak showed up at a valve fourteen months later. One call, someone came that week, covered under the workmanship warranty.",
  },
  {
    id: "sofia-h", name: "Sofia H.", area: "travis-heights", neighborhood: "Travis Heights", project: "Porch enclosure", date: "October 2023",
    quote: "Permit review took longer than we hoped. Oakline used the wait to finish selections and order windows, so once approval came through the work moved quickly. The new room looks like it came with the house.",
  },
];

export const featuredReviews = reviews.filter((r) => r.pull);

export const getReview = (id: string) => reviews.find((r) => r.id === id);
