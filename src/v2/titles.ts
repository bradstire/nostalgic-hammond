// Search titles for product pages: people type "t shirt" and the town ("van nuys t shirt", "camelot music tshirt",
// "san fernando valley t shirts" in Google's suggestions, read 2026-12-15; "<town> tee" suggests golf tee times). The name on the page,
// in the cart, the feed and the structured data stays "Tee". A city is added only where the name does not say it, and only
// cities the place's own page gives.
const CITY: Record<string, string> = {
  'devonshire-downs-tee': 'Northridge', 'fantasy-faire-1967-tee': 'Northridge', 'leons-steak-house-sign-tee': 'North Hollywood',
  'mikes-pizza-menu-tee': 'Panorama City', 'rustys-hacienda-tee': 'North Hollywood', 'phils-diner-tee': 'North Hollywood',
  'the-sugar-shack-tee': 'North Hollywood', 'the-jolly-roger-menu-tee': 'Sherman Oaks', 'valley-plaza-sign-tee': 'North Hollywood',
  'valley-music-theatre-tee': 'Woodland Hills', 'june-ellens-donuts-tee': 'Van Nuys Blvd.', 'the-pass-club-tee': 'Santa Susana Pass',
  // GSC 28 days to Dec 31 (Q516): tee 0 / 11 pos 21.5 while /places/moby-disc/ ("Van Nuys, Sherman Oaks & Canoga Park") sold #1005
  'moby-disc-records-tee': 'Van Nuys & Sherman Oaks',
  // HM toggery tee, GSC 28 days to Dec 22: 8 impressions pos 16.6, queries "the toggery", "the toggery monroe la" (another shop) (Q378)
  'toggery-shop-logo-tee': 'Hammond, LA', 'toggery-shop-hat': 'Hammond, LA',
  // GSC 28 days to Dec 31 (Q517): HM product pages at pos 6.6–9.1 with 0 clicks (Casa 0/7, Cave Tangi hat 0/6, black 0/5, white 0/2,
  // Joy 0/5, Didi-Wa 0/1); their place pages' titles all say "Hammond, LA"; HB Britches tee 0/5 pos 7.0 (page: Hattiesburg)
  'casa-de-fresa-hotel-front-back-tee': 'Hammond, LA', 'cave-tangi-dad-hat-khaki': 'Hammond, LA', 'cave-tangi-tee-black': 'Hammond, LA',
  'cave-tangi-tee-white': 'Hammond, LA', 'joy-drive-in-courtesy-pass-tee': 'Hammond, LA', 'didi-wa-restaurant-sign-tee': 'Hammond, LA',
  'mississippi-britches-tee': 'Hattiesburg, MS',
  // GSC 28 days to Dec 31 (Q523): Camelot hat 0/2 pos 5.0, tri-stripe 0/1 5.0; the brand suffix is their only town word, and the
  // Camelot page title says "Cloverleaf Mall, Hattiesburg"
  'camelot-music-hat': 'Hattiesburg, MS', 'camelot-music-hat-dark': 'Hattiesburg, MS', 'camelot-music-tri-stripe-tee': 'Hattiesburg, MS',
  // GSC 28 days to Jan 1 (Q527): Rainbow Bag tee 0/6 pos 16.2, no town in its title; socks 0 impressions (left as is)
  'camelot-music-1974-bag-tee': 'Hattiesburg, MS',
  // Q533 (GSC 28 days to Jan 1): titles whose only town word was the brand suffix, pages with impressions; place pages say Hammond, LA / Hattiesburg
  'rushs-drive-in-tee': 'Hammond, LA', 'magnolia-inn-restaurant-sign-tee': 'Hammond, LA', 'fiesta-club-tee': 'Hammond, LA',
  'main-street-hattiesburg-framed-poster-18-12': 'Hattiesburg, MS', 'old-english-h-hat': 'Hattiesburg, MS',
};
// Whole titles for tees people look for by kind ("drag strip t shirts", "old drag racing t shirts", "san fernando drag strip",
// read 2026-12-15): the design's own words first, then what it is. The shirts are new; nothing here calls them vintage.
const FULL: Record<string, string> = {
  'hub-city-drag-raceway-tee': 'Hub City Drag Raceway T-Shirt, Hattiesburg Drag Strip, 1966',
  'san-fernando-raceway-tee': 'San Fernando Raceway Drag Strip T-Shirt, 1955–1969',
  // "zodys shirt" / "zodys t shirt" (Google, read 2026-12-24): ours 18th / 12th; the rest of the first page says "Discount Department Store" (Q381)
  'zodys-canoga-park-tee': 'Zodys Discount Department Store T-Shirt, Canoga Park',
  // the colour list pushed this title past 60 characters, so the town was dropped; americanretroapparel.com sells a "Speed's Restaurant" tee
  // titled for Hattiesburg (read 2026-12-27, Q401)
  // "gemco shirt" / "builders emporium shirt" (Google, read 2026-12-27, Q405): ours not in the first 8–9; the first page says
  // "Department Store" and "Hardware Store"; both descriptions come from the place pages (GEMCO: membership department store;
  // Builders Emporium: the Van Nuys hardware store that became a chain)
  'gemco-membership-card-tee': 'GEMCO Department Store Membership Card T-Shirt',
  // GSC 28 days to Dec 31 (Q513): tee 0 / 4 pos 7.8, queries hidden; the White Front page title says "Discount Department Store" (Q316)
  'white-front-canoga-park-tee': 'White Front Discount Department Store T-Shirt, Canoga Park',
  'builders-emporium-van-nuys-tee': 'Builders Emporium Hardware Store T-Shirt, Van Nuys',
  'albert-speeds-restaurant-sign-tee': 'Albert Speed\'s Restaurant Sign T-Shirt, White, Hattiesburg',
};
export function productTitle(handle: string, name: string, town: string, suffix: string): string {
  if (FULL[handle]) return FULL[handle];
  const t = name.replace(/\bTee\b/, (m, i: number) => (/Baby $/.test(name.slice(0, i)) ? m : 'T-Shirt'));
  const city = CITY[handle];
  if (city && `${t}, ${city}`.length <= 60) return `${t}, ${city}`;
  // The layout drops the brand suffix past 60 characters, and the town's name goes with it: say the town instead where it fits.
  if (!`${t} ${suffix}`.includes(town) || `${t} | ${suffix}`.length > 60) {
    if (!t.includes(town) && `${t}, ${town}`.length <= 60) return `${t}, ${town}`;
  }
  return t;
}
