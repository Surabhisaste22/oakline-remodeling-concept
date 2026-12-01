/** Art-directed Unsplash photography. Stock images stand in for project photography. */
export type Photo = { id: string; alt: string; position?: string };

const photo = (id: string, alt: string, position?: string): Photo => ({ id, alt, position });

export const photos = {
  hero: photo("photo-1738168246881-40f35f8aba0a", "Calm living room with an olive green sectional, round dark coffee table, arched floor lamp and tall curtained windows"),
  kitchenNavy: photo("photo-1687942918532-69295473701d", "Kitchen with deep blue-grey cabinets, a walnut island with a marble top and three globe pendants"),
  kitchenWood: photo("photo-1788910209057-45a91c34e9f2", "Warm kitchen with flat-front oak cabinets, a pale island and four wooden stools"),
  kitchenWhite: photo("photo-1601760561441-16420502c7e0", "White kitchen with a farmhouse sink under a window, shaker cabinets and a vaulted ceiling"),
  kitchenTaupe: photo("photo-1759239572496-4ec13e7643d6", "Kitchen with mushroom-painted cabinets, a butcher block peninsula and woven window shades"),
  kitchenWalnut: photo("photo-1556912167-f556f1f39fdf", "Walnut-fronted island with four carved stools in front of white glass-door cabinets and hex tile"),
  kitchenSink: photo("photo-1682888818602-b4492fadf2f8", "White kitchen with an apron-front sink, brass faucet and a plaster range hood"),
  beforeKitchenOak: photo("photo-1733431769311-f33ee6f83d15", "Dated kitchen with orange-toned oak cabinets, a fluorescent ceiling box and checkered vinyl floor"),
  beforeKitchenWood: photo("photo-1699615823047-700ca5e2bab4", "Older kitchen crowded with carved wood cabinets, patterned tile and countertop appliances"),
  bathWarm: photo("photo-1771681278369-e2a5480b8c29", "Light bathroom with an oak vanity, round brass mirror, marble shower and a large leafy plant"),
  bathTravertine: photo("photo-1763485955497-f5ef5d178698", "Bathroom in warm travertine with a walk-in shower, lit bench and walnut double vanity"),
  bathGreen: photo("photo-1682888818696-906287d759f5", "Sage green double vanity with arched brass mirrors beside a marble shower"),
  bathSand: photo("photo-1781344334947-60c704bafd51", "Primary bathroom with sand-colored stacked tile, an oak vanity and a freestanding tub"),
  beforeBath: photo("photo-1650315534102-3ca1e51d41c5", "Worn bathroom with square white tile, a metal-legged sink and a dated toilet"),
  beforeBathBlue: photo("photo-1630840450974-7c7ddad8bdfe", "Dated bathroom lined floor to ceiling in glossy cobalt blue tile"),
  basement: photo("photo-1765959617888-30837a158667", "Finished basement den with navy walls, wood floor, a painted brick fireplace and tall bookshelves", "top"),
  beforeBasement: photo("photo-1782353921981-bb73a53a7482", "Unfinished basement with exposed joists, steel posts and a concrete floor"),
  media: photo("photo-1789381565458-73e4c3a76c18", "Low-lit media room with a deep grey sectional facing a projection screen and bookshelves"),
  livingBeams: photo("photo-1756302637887-1c00e98fd0cc", "Living room with exposed wood ceiling beams, a cognac leather sofa and two tall windows"),
  livingSectional: photo("photo-1770736158887-9a0f3702416e", "Large family room with a long linen sectional, striped rug, a wall of windows and a lit fireplace"),
  livingDining: photo("photo-1560185007-cde436f6a4d0", "Open dining and living space with pale wood floors, pendant lights and a vaulted ceiling"),
  livingTaupe: photo("photo-1757792859308-b8d2115a0010", "Sitting room with olive-grey walls, a boucle sofa, plaid cushions and candlesticks"),
  sunroom: photo("photo-1773847469674-189153e5e32d", "Bright added room wrapped in white-framed windows, with a small round table and potted plants"),
  additionExterior: photo("photo-1754063257992-bb9eabdbdd86", "Back of a house with a new white rear extension and wide glass doors onto a patio"),
  framing: photo("photo-1656733911001-16912b79d2bf", "Open framed interior with exposed floor joists, wall studs and stacked materials"),
  demolition: photo("photo-1768321917806-b4b6fbbef837", "Interior mid-renovation with walls opened to the studs and materials stacked on the floor"),
  roofFraming: photo("photo-1676802037786-3697d60497ae", "New timber roof framing going up against a clear blue sky"),
  bungalow: photo("photo-1649160697540-919919405e76", "Sage green Craftsman bungalow with a deep columned front porch"),
  cottage: photo("photo-1675583121177-b8f8eaea3c24", "White cottage-style house with a wood front door, front steps and clipped shrubs"),
  blueprints: photo("photo-1603901622056-0a5bee231395", "Hand-drawn floor plan on a drafting table with pencils, tape and a drawing tube"),
  carpenter: photo("photo-1631396326838-de37e5f8bcbc", "Carpenter in a leather apron hand-planing a board in a wood shop"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const getPhoto = (key: PhotoKey): Photo => photos[key];

/** Builds a CDN URL. `ratio` (width / height) keeps crops consistent between breakpoints. */
export function photoUrl(key: PhotoKey, ratio?: number) {
  const p = getPhoto(key);
  const params = new URLSearchParams();
  if (ratio) params.set("ratio", ratio.toFixed(4));
  if (p.position) params.set("crop", p.position);
  const query = params.toString();
  return `https://images.unsplash.com/${p.id}${query ? `?${query}` : ""}`;
}

export const ogImage = (key: PhotoKey) => `https://images.unsplash.com/${getPhoto(key).id}?w=1200&h=630&fit=crop&q=75&auto=format`;
