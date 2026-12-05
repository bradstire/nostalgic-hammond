// Storefront v2 constants and types shared by every town. Town content lives in src/v2/towns/<slug>.ts.

export const FREE_SHIP = 60;
// Business that operates all three shops (and the Shopify checkout). Brad's standing address ruling of 2026-11-09.
export const OPERATOR = { name: 'Nostalgic Provisions', address: '823 Highland Ave #8, Glendale, CA 91202' };
// Printful "Holiday order deadlines 2026" (https://www.printful.com/holiday-order-deadlines, read 2026-11-20, Christmas 2026,
// fulfilled in and shipped to the US, standard shipping): Apparel Dec 09, Home & Living and accessories Dec 10. Deadlines close at
// end of day Pacific; a mixed order follows its earliest category, so the sites quote Dec 9. Printful calls these estimates and
// may change them. Remove or soften this copy after Dec 9.
export const HOLIDAY_CUTOFF = 'December 9';
// Printful: fulfillment 2–5 business days; US standard shipping 3–4 business days after fulfillment.
export const SHIP_MAKE = '2–5'; export const SHIP_TRANSIT = '3–4';

export type Place = {
  slug: string;
  name: string;          // display name
  short: string;         // tile label
  era?: string;          // optional: left off where no date is on the record
  line: string;          // one-line hook for tiles
  story: string[];       // paragraphs on the place page
  // Paragraphs (and their sources) shown only once a product with this handle prefix is in the store.
  storyIf?: { prefix: string; text: string; source?: { label: string; url?: string } }[];
  facts: { k: string; v: string }[];
  sources: { label: string; url?: string }[];
  prefixes: string[];    // product handle prefixes that belong here
  tile: string;          // <placeDir>/<tile>-(600|900).(webp|avif), -900.jpg for sharing
  tileTall?: boolean;    // place-page image is square (900×900) rather than 4:3
  tone: string;          // tile background
  ink: string;           // tile text colour
  note?: string;         // not-affiliated line, shown on place + product pages
  locality?: string;     // town the place was in, when it isn't the site's town (structured data)
  catchAll?: boolean;    // "Around <town>": not counted as a story in headings
  parent?: string;       // NAMES only: slug of the place whose collection this business sits in
  seoTitle?: string;     // search title where the plain name draws the wrong searcher (e.g. people looking for opening hours)
  seoDescription?: string; // search snippet to pair with seoTitle (same sources as the story)
};

// color pins a variant of a multi-colour product; label only names the colour of a single-colour product.
export type PairItem = { h: string; color?: string; label?: string };
export type Pair = { title: string; items: PairItem[]; note: string };
export type Faq = { q: string; a: string };

export const TYPE_LABEL: Record<string, string> = {
  'T-SHIRT': 'Tee', EMBROIDERY: 'Hat', SUBLIMATION: 'Socks', 'FRAMED-POSTER': 'Framed print',
};
export const TYPE_ORDER = ['Tee', 'Sweatshirt', 'Hat', 'Socks', 'Framed print'];
export const TYPE_SLUG: Record<string, string> = { Tee: 'tees', Sweatshirt: 'sweatshirts', Hat: 'hats', Socks: 'socks', 'Framed print': 'prints' };
// Plural label for filters and links ("Framed prints", "Socks").
export const typePlural = (t: string) => (t === 'Framed print' ? 'Framed prints' : t === 'Socks' ? 'Socks' : t + 's');
// "tees, hats, socks and prints" for the types a town actually stocks.
export function typePhrase(types: string[]): string {
  const w = TYPE_ORDER.filter((t) => types.includes(t)).map((t) => (t === 'Framed print' ? 'prints' : typePlural(t).toLowerCase()));
  return w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}` : w.join('');
}
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
export const numWord = (n: number) => NUM[n] || String(n);

export const COLOR_HEX: Record<string, string> = {
  White: '#ffffff', 'Vintage White': '#f1e8d2', Black: '#151515', Maroon: '#6b1e2a', Navy: '#1f2a44',
  'Military Green': '#4b5a3a', Stone: '#cfc6b4', Khaki: '#b9a57e', Cranberry: '#9e2235',
  'Natural / Black': '#f1e8d2',
  Cream: '#f1e8d2', Forest: '#23402f', 'White / Black': '#ffffff',
};

// Size charts from Printful (flat measurements in inches). Towns map each tee to a blank.
export const SIZE_CHART = {
  mc1082: { name: 'Cotton Heritage MC1082 premium tee · 100% combed ring-spun cotton, 5.5 oz', sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], width: [18, 20, 22, 24, 26, 28], length: [28, 29, 30, 31, 32, 33] },
  ringer: { name: 'Unisex ringer tee · 100% combed ring-spun cotton, 4.3 oz', sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], width: [19, 20.5, 22, 24, 26, 28], length: [28, 29, 30, 31, 32, 33] },
  bc3001: { name: 'Bella+Canvas 3001 unisex tee · airlume cotton', sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], width: [18, 20, 22, 24, 26, 28], length: [28, 29, 30, 31, 32, 33] },
};
export type Blank = keyof typeof SIZE_CHART;

// Printful sock sizes (from the product spec).
export const SOCK_CHART = [
  { s: 'S', w: '6–8', m: '5–6.5' },
  { s: 'M', w: '8.5–11', m: '7–9.5' },
  { s: 'L', w: '11.5–13', m: '10–13' },
];

// Everything a town supplies to the v2 storefront.
export type TownContent = {
  PLACES: Place[];
  // One page per business name inside a shared place (/places/<slug>): same layout, its own story, sources and pieces.
  // Products keep their place; a name page lists the place's products whose handle starts with its prefixes.
  NAMES?: Place[];
  // A product that matches no place lands here (slug), or nowhere when null.
  FALLBACK_PLACE: string | null;
  // Places with no products are left out of grids, nav and routes.
  HIDE_EMPTY_PLACES: boolean;
  HELD_PREFIXES: string[];
  SINGLE_COLOR: Record<string, string>;
  TYPE_OVERRIDE: Record<string, string>;
  blankFor: (handle: string, imageUrl?: string) => Blank | null;  // size chart for a tee, or none
  START_HERE: string[];
  // Also add the first piece of any place the START_HERE list doesn't cover yet.
  AUTO_START: boolean;
  // Optional ranked order for Shop all and for items inside a place (strongest first). Unlisted items follow in place order.
  SHOP_ORDER?: string[];
  NOTE_BY_PREFIX: Record<string, string>;
  DESC_OVERRIDE: Record<string, string>;
  PAIRS: Pair[];
  FAMILIES: string[][];
  MEMBER_LABEL: Record<string, string>;
  TITLE_OVERRIDE: Record<string, string>;
  FRAME_SIZE: Record<string, string>;
  FAQ: Faq[];
  // Catalog selection: a Storefront search query, plus a tag filter applied in code.
  CATALOG_QUERY: string | null;
  includeTags: (tags: string[]) => boolean;
  PRODUCT_IMAGES: Record<string, string>;   // Shopify image basename -> local cut-out base path
  OPAQUE_IMAGES: string[];                   // Shopify image basenames that are opaque photos (no cut-out shadow); scripts/opaque_images.py
  PHOTO_IMAGES?: string[];                   // local copies that are still opaque photos (colour-corrected on-model shots)
  DETAIL: string[]; DETAIL_DIR: string;      // print close-ups: <DETAIL_DIR>/<handle>-(360|540|800).webp
  SOCK_FIX: string[]; SOCK_DIR: string;
  STALE_IMAGE: RegExp | null;
  // Colour whose photo leads a multi-colour product (card image, default swatch); else the first photo's colour.
  MAIN_COLOR?: Record<string, string>;
  PLACE_DIR: string;
  ADD_ONS: string[];                         // cart drawer: items offered to close the free-shipping gap
  MATE_FALLBACK: Record<string, string | null>;  // product page "complete the pair" defaults by type
  TYPE_IMG: Record<string, string>;          // home "shop by type" images
  COPY: {
    homeTitle: string;          // home page <title>, after "<brand>: "
    metaDescription: string;    // default meta description
    ogImage: string;            // default share image
    placesDesc: string;         // /places meta description
    shopDesc: string;           // /shop meta description
    footerBlurb: string;
    footerLegalHtml: string;    // raw HTML
    aboutDesc: string;          // /about meta description
    termsArtworkHtml: string;   // "Our artwork" paragraph on /terms (raw HTML)
    startTitle?: string;        // home "Start here" heading; default "Start here: one piece from every story"
  };
};

// Products whose US standard rate is the same in all three places Google and buyers see it (read 2026-12-05): Shopify's
// Printful profiles "Tshirts (#PF-FRG1)" and "(#PF-FRG1001)" charge $4.95 (connector), each Merchant Center account's one
// shipping policy is a flat $4.95, free at $60+, 5–9 days, US (read in the Mac mini's Chrome), and checkout's automatic
// discount "Free US shipping on orders $60+" matches. Only these carry shippingDetails in their Product JSON-LD (Q126);
// hats ($4.69), framed prints ($10.89 / $14.49) and the hoodie profile ($8.79) differ from MC's $4.95, so they carry none.
export const SHIP_RATE_US = 4.95;
export const SHIP_RATE_HANDLES = new Set<string>([
  'hammond-phys-ed-ringer-tee', 'cave-tangi-tee-black', 'cave-tangi-tee-cream', 'cave-tangi-tee-white',
  'retro-sketch-raglan-baby-tee', 'retro-sketch-3-4-sleeve-raglan', 'hattiesburg-phys-ed-ringer-tee',
  'camelot-music-1974-bag-tee', 'camelot-music-cloverleaf-sign-tee', 'old-english-h-hattiesburg-physical-education-ringer-tee',
  'old-english-h-phys-ed-ringer-tee', 'old-english-h-pocket-tee-black', 'old-english-h-pocket-tee',
  'old-english-h-hattiesburg-physical-education-tee-black', 'old-english-h-phys-ed-tee-black', 'sacks-army-store-tee-natural',
  'albert-speeds-pylon-tee', 'albert-speeds-restaurant-sign-tee-black', 'albert-speeds-restaurant-sign-tee',
  'culpepper-body-paint-tee', 'culpepper-body-paint-tee-black', 'camelot-music-tri-stripe-tee',
  'camelot-music-cloverleaf-sign-tee-black', 'hub-city-drag-raceway-tee', 'beverly-drive-in-theatre-tee-natural',
  'beverly-drive-in-theatre-tee', 'toggery-shop-logo-tee', 'casa-de-fresa-hotel-dixie-home-ad-tee',
  'galaxy-drive-in-courtesy-pass-tee-natural', 'joy-drive-in-courtesy-pass-tee', 'didi-wa-restaurant-sign-tee',
  'rushs-drive-in-tee', 'casa-de-fresa-hotel-front-back-tee', 'magnolia-inn-restaurant-sign-tee',
  'galaxy-drive-in-courtesy-pass-card-tee', 'van-nuys-phys-ed-ringer-tee', 'san-fernando-phys-ed-tee',
  'san-fernando-raceway-tee', 'van-nuys-blvd-cruise-night-tee', 'valley-music-theatre-tee',
  'greetings-from-san-fernando-valley-tee-black', 'greetings-from-san-fernando-valley-tee', 'fm-station-north-hollywood-tee',
  'valley-plaza-sign-tee', 'mikes-pizza-menu-tee', 'gemco-membership-card-tee', 'zodys-canoga-park-tee',
  'white-front-canoga-park-tee', 'the-jolly-roger-menu-tee', 'leons-steak-house-sign-tee', 'devonshire-downs-tee',
  'webers-place-reseda-tee', 'sasch-studio-city-tee', 'encino-bowl-sign-tee', 'rustys-hacienda-tee',
  'dons-restaurant-burbank-tee', 'june-ellens-donuts-tee', 'mississippi-britches-tee', 'sacks-army-store-tee',
  'fiesta-club-tee', 'moby-disc-records-tee', 'the-pass-club-tee', 'phils-diner-tee', 'the-sugar-shack-tee',
  'fantasy-faire-1967-tee', 'biffs-restaurants-menu-tee', 'builders-emporium-van-nuys-tee',
]);
