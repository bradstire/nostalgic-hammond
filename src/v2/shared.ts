// Storefront v2 constants and types shared by every town. Town content lives in src/v2/towns/<slug>.ts.

export const FREE_SHIP = 60;
// Business that operates all three shops (and the Shopify checkout). Brad's standing address ruling of 2026-11-09.
export const OPERATOR = { name: 'Nostalgic Provisions', address: '823 Highland Ave #8, Glendale, CA 91202' };
// Printful "Holiday order deadlines 2026" (https://www.printful.com/holiday-order-deadlines, read 2026-11-20, Christmas 2026,
// fulfilled in and shipped to the US, standard shipping): Apparel Dec 09, Home & Living and accessories Dec 10. Deadlines close at
// end of day Pacific; a mixed order follows its earliest category, so the sites quote Dec 9. Printful calls these estimates and
// may change them. Every order-by line on the sites reads this constant and disappears while it is empty: set it to '' the day
// after the deadline, and to the new date next season.
export const HOLIDAY_CUTOFF: string = '';
// After the deadline: while HOLIDAY_CUTOFF is empty and this is set, the product page, gift page and shipping page say the
// order-by date has passed (Printful's page gives no later date and no express date for US orders; read 2026-11-25). The note
// carries data-until and the layout removes it in the browser after that day, so no push is needed on Dec 26. Set to '' next season.
export const HOLIDAY_PASSED: string = ''; export const HOLIDAY_PASSED_UNTIL = '2026-12-25';
// Q389: the Dec 10-15 US Express notes (product page, gift page, home pairs note and Express Pair) are built into the HTML only
// while this is true; their dated scripts then show them between their dates. false after the season, so no expired block ships.
// Next season: set true and move the dates in Pdp, Gifts, Home and CartDrawer to Printful's new ones.
export const XMAS_EXPRESS: boolean = false;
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
  theme?: boolean;       // NAMES only: a story across several places (no parent); its products keep their own place's links
  seoTitle?: string;     // search title where the plain name draws the wrong searcher (e.g. people looking for opening hours)
  seoDescription?: string; // search snippet to pair with seoTitle (same sources as the story)
  // Optional list under the products (the stores of a mall, the restaurants of a theme). slug links a name page of ours.
  list?: { h: string; intro?: string; items: { n: string; t?: string; slug?: string }[] };
  listFirst?: boolean;   // the list is the answer people came for: show it above the products
  piecesTitle?: string;  // product heading where we sell nothing under the page's own name
  piecesLink?: { slug: string; label: string };  // with piecesTitle: link to the page the products come from
  piecesFirst?: string[]; // handle prefixes shown first in the products row (the designs the page's searchers came for)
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
    shopTitle?: string;         // /shop search title (default "Shop all")
    giftsTitle?: string;        // /gifts search title ("hattiesburg gifts", "hattiesburg souvenirs", "san fernando valley gifts" are suggested, 2026-12-15); the heading stays "Gifts for someone from <town>"
    shopDesc: string;           // /shop meta description
    footerBlurb: string;
    footerLegalHtml: string;    // raw HTML
    aboutDesc: string;          // /about meta description
    termsArtworkHtml: string;   // "Our artwork" paragraph on /terms (raw HTML)
    startTitle?: string;        // home "Start here" heading; default "Start here: one piece from every story"
  };
};
