'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileClock } from 'lucide-react';
import { draftProducts, publishedReport } from '@/lib/data/draftProducts';
import { matchesProduct } from '@/components/products/matchesProduct';

export default function CertificateLookup({ initialSlug }: { initialSlug?: string }) {
  const selected = draftProducts.find(p => p.slug === initialSlug);
  const [exactSlug, setExactSlug] = useState(selected?.slug);
  const [query, setQuery] = useState(selected?.identity?.lot ? '' : selected?.name ?? '');
  const [lot, setLot] = useState(selected?.identity?.lot ?? '');
  const code = lot.trim().toUpperCase();
  const results = draftProducts.filter(p => (!exactSlug || p.slug === exactSlug) && matchesProduct(p, query) &&
    (!code || p.identity?.lot === code));
  const item = results.length === 1 ? results[0] : null;
  const subject = ['Certificate enquiry', item?.name ?? query, item?.strength, code].filter(Boolean).join(' ');

  return (
    <>
      <h2 className="text-2xl font-black text-[#13283b]">Find a certificate</h2>
      <div className="mt-4 grid items-end gap-3 rounded-2xl border border-[#b9d2dc] bg-white p-4 text-sm font-bold text-[#123d63] sm:grid-cols-[1fr_1fr_auto] sm:p-5">
        <label>Product or strength
          <input type="search" placeholder="e.g. Selank 10 mg" value={query} onChange={e => { setExactSlug(undefined); setQuery(e.target.value); }}
            className="mt-2 block w-full rounded-xl border border-[#adc5d1] px-3 py-3 text-base font-normal" />
        </label>
        <label>Exact lot number
          <input type="search" placeholder="Enter the lot on your vial" value={lot} onChange={e => { setExactSlug(undefined); setLot(e.target.value); }}
            className="mt-2 block w-full rounded-xl border border-[#adc5d1] px-3 py-3 text-base font-normal" />
        </label>
        <button type="button" className="rounded-xl bg-[#123d63] px-5 py-3.5 text-white hover:bg-[#061b3a]"
          onClick={() => { setExactSlug(undefined); setQuery(''); setLot(''); }}>Clear filters</button>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#40586b]">
        <p role="status" className="font-bold">{results.length === 0 ? 'No matching product. Check the strength and lot, including zeros and the letter O.' :
          results.length + (results.length === 1 ? ' matching product' : ' matching products')}</p>
        <a href={'mailto:info@novapurelabs.ca?subject=' + encodeURIComponent(subject)} className="font-bold underline underline-offset-4">Email about a certificate</a>
      </div>
      {item && !publishedReport(item) && <p className="mt-3 text-sm text-[#40586b]">{item.identity?.lot ? 'No certificate is currently published for this lot.' : 'No certificate is currently published for this product.'}</p>}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => {
            const report = publishedReport(product);
            return (
              <article key={product.slug} className="overflow-hidden rounded-2xl border border-[#b9d2dc] bg-white shadow-[0_12px_32px_rgba(6,27,58,.07)]">
                <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[112px_1fr]">
                  <Link href={`/products/${product.slug}`} className="relative min-h-32 overflow-hidden border-r border-[#d2e0e5] bg-[radial-gradient(circle_at_50%_35%,#fff,#e8f5f8_70%,#d2e5eb)]" aria-label={`View ${product.name} ${product.strength}`}>
                    <Image src={product.image} alt="" fill sizes="112px" className="object-contain" />
                  </Link>
                  <div className="flex min-w-0 flex-col p-4">
                    <h3 className="text-base font-black leading-tight text-[#18222a]">{product.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#1d4a68]">{product.strength}</p>
                    {product.identity?.lot && <p className="mt-2 font-mono text-xs text-[#40586b]">Lot {product.identity.lot}</p>}
                    <div className="mt-auto pt-3">
                      {report ? (
                        <div className="space-y-2 text-xs text-[#40586b]">
                          <p>{report.laboratory} · {report.reportId} · {report.issuedAt}</p>
                          <a href={report.documentUrl} download className="block underline">Download report</a>
                          <a href={report.documentUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#123d63] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#061b3a]"><CheckCircle2 size={14} /> View original report</a></div>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#b2c8d1] bg-[#edf6f9] px-3.5 py-1.5 text-xs font-bold text-[#526f82]"><FileClock size={14} /> Certificate pending</span>
                      )}
                    </div>
                  </div>
                </div>
                <Link href={`/products/${product.slug}`} className="flex items-center justify-between border-t border-[#d6e2e7] px-4 py-2.5 text-xs font-bold text-[#526f82] transition hover:bg-[#edf7fa] hover:text-[#123d63]">View product details <ArrowRight size={14} /></Link>
              </article>
            );
          })}
        </div>

    </>
  );
}
