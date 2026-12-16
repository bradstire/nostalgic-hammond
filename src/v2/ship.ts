// Google product category and US shipping rate per variant: shared by the Merchant Center feed (/feeds/google.xml) and the
// product pages' JSON-LD, so both always state the same rate (Q127).
import type { V2Product, V2Variant } from './catalog';

// Google product taxonomy IDs.
export function category(p: V2Product): { id: number; apparel: boolean } {
  const t = `${p.type} ${p.productType} ${p.title}`.toLowerCase();
  if (/\b(framed )?(print|poster|postcard)s?\b/.test(t)) return { id: 500044, apparel: false }; // Decor > Artwork > Posters, Prints & Visual Artwork
  if (/\bsocks?\b/.test(t)) return { id: 209, apparel: true };                    // Clothing > Underwear & Socks > Socks
  if (/\bhats?\b|\bcaps?\b/.test(t)) return { id: 173, apparel: true };          // Clothing Accessories > Hats
  if (/sweatshirt|hoodie|crew neck/.test(t)) return { id: 5388, apparel: true };     // Clothing > Activewear > Sweatshirts
  return { id: 212, apparel: true };                                      // Clothing > Shirts & Tops
}

// US flat rates from the Shopify shipping profiles (Printful), 10-26.
// One rate per kind of item, however many of it (read 2026-12-16 from the Storefront cart for 92 buyable products and for the
// combinations that stay under $60: two pairs of socks 4.69, hat + socks 9.38, tee + socks 9.64; AK, HI and PR pay the same).
export function shipRate(p: V2Product, v: V2Variant, cat: { id: number }): number {
  if (v.price >= 60) return 0;
  if (cat.id === 500044) return /16\D*20|medium/i.test(`${v.title} ${p.title}`) ? 14.49 : 10.89;
  if (cat.id === 5388) return 8.79;
  if (cat.id === 173 || cat.id === 209) return 4.69;
  return 4.95;
}
