import type { DraftProduct } from '@/lib/data/draftProducts';

const aliases: Record<string, string> = {
  'ss-31-10mg': 'Elamipretide',
  'pt-141-10mg': 'Bremelanotide',
  'nad-plus-500mg': 'Nicotinamide adenine dinucleotide NAD plus',
  'dsip-10mg': 'Delta sleep-inducing peptide',
  'kpv-10mg': 'Lysine proline valine',
};

const normalize = (s: string) => s.toLowerCase().replace(/[-\s()/]+/g, '');

export function matchesProduct(product: DraftProduct, query: string) {
  const name = normalize(query.replace(/\d+\s*m[gl]\b/gi, ''));
  const strength = query.match(/\d+\s*m[gl]\b/i)?.[0];
  if (strength && normalize(strength) !== normalize(product.strength)) return false;
  const alias = product.name === 'Retatrutide' ? 'LY3437943' : aliases[product.slug];
  return [product.name, alias, product.slug].some(value => value && normalize(value).includes(name));
}
