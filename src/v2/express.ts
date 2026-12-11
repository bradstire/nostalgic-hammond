// US Express (Printful flat rate, "US Express Rate (phone number required)") exists only on these products' delivery profiles:
// #PF-FRG1001 tees $9.99, #PF-FRG1096 snapbacks $11.99, #PF-FRG1042 dad hats $11.99 (Shopify connector, read 2026-12-04 03:3xZ).
// Used by the product page (Q165) and the gift page's Dec 10-15 line (Q167). Printful 2026: US Express Christmas date Dec 15.
export const EXPRESS_US: Set<string> = new Set(['mississippi-britches-tee', 'sacks-army-store-tee', 'fiesta-club-tee', 'moby-disc-records-tee', 'the-pass-club-tee', 'phils-diner-tee', 'the-sugar-shack-tee', 'fantasy-faire-1967-tee', 'biffs-restaurants-menu-tee', 'builders-emporium-van-nuys-tee',
  'hub-city-drag-raceway-hat', 'camelot-music-hat', 'camelot-music-hat-dark', 'mississippi-britches-hat', 'albert-speeds-hat', 'old-english-h-hat', 'old-english-h-hat-black', 'culpepper-body-paint-hat', 'casa-de-fresa-hotel-hat', 'toggery-shop-hat', 'van-nuys-blvd-cruise-night-hat',
  'cave-tangi-dad-hat-black', 'cave-tangi-dad-hat-forest', 'cave-tangi-dad-hat-khaki']);

// Q175: one all-Express pair per town, shown first on the home page Dec 10-15 (Pacific) only: both pieces offer US Express,
// so the cart can choose it at checkout. Handles that are not in a town's catalog drop out, so each town builds its own.
import type { Pair } from './shared';
export const XMAS_PAIRS: Pair[] = [
  { title: 'The Express Pair', items: [{ h: 'fiesta-club-tee' }, { h: 'cave-tangi-dad-hat-khaki', label: 'Khaki' }], note: 'The Fiesta Club on a tee and the Cave Tangi on a cap: both offer US Express.' },
  { title: 'The Express Pair', items: [{ h: 'mississippi-britches-tee' }, { h: 'mississippi-britches-hat' }], note: 'Mississippi Britches on a tee and a cap: both offer US Express.' },
  { title: 'The Express Pair', items: [{ h: 'biffs-restaurants-menu-tee' }, { h: 'van-nuys-blvd-cruise-night-hat' }], note: "Biff's menu on a tee and the Cruise Night cap: both offer US Express." },
];
