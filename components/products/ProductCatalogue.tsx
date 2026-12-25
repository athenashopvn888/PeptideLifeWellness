'use client';

import { useState } from 'react';
import { matchesProduct } from './matchesProduct';
import DraftProductCard from '@/components/products/DraftProductCard';
import { catalogueGroups, type DraftProduct } from '@/lib/data/draftProducts';

const filters = ['All', ...catalogueGroups] as const;

export default function ProductCatalogue({ products }: { products: DraftProduct[] }) {
  const [group, setGroup] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const matches = products.filter(p => matchesProduct(p, query));
  const visible = matches.filter(p => group === 'All' || p.catalogueGroup === group);
  if (sort === 'az') visible.sort((a, b) => a.name.localeCompare(b.name, 'en') || parseFloat(a.strength) - parseFloat(b.strength));

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#526f82]">Browse</p>
          <h2 role="status" className="mt-1 text-xl font-black tracking-tight text-[#13283b] sm:text-2xl">
            {visible.length} {visible.length === 1 ? 'listing' : 'listings'}
          </h2>
        </div>
        <span className="rounded-full border border-[#c5d0d6] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#526f82]">Prices TBA</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input type="search" aria-label="Search products" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Product name or strength" className="min-w-0 basis-full rounded-xl border border-[#adc5d1] bg-white px-4 py-3 sm:flex-1" />
        <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)} className="rounded-xl border border-[#adc5d1] bg-white px-3 py-3 text-sm">
          <option value="default">Catalogue order</option>
          <option value="az">Name A–Z</option>
        </select>
        <button type="button" onClick={() => { setGroup('All'); setQuery(''); setSort('default'); }} className="p-2 text-sm font-bold text-[#123d63] underline underline-offset-4">Clear filters</button>
      </div>
      <div className="relative mt-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by catalogue group">
          {filters.map((option) => {
            const selected = group === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setGroup(option)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${selected ? 'border-[#123d63] bg-[#123d63] text-white' : 'border-[#c5d5de] bg-white text-[#40586b] hover:border-[#123d63]'}`}
              >
                {option} · {option === 'All' ? matches.length : matches.filter(p => p.catalogueGroup === option).length}
              </button>
            );
          })}
        </div>
      </div>
      {!visible.length && <p className="mt-6">No products match. Try another strength or clear the filters.</p>}

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((product) => <DraftProductCard key={product.slug} product={product} />)}
      </div>
    </div>
  );
}
