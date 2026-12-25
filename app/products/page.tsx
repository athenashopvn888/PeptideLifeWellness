import type { Metadata } from 'next';
import CompactPageHeader from '@/components/layout/CompactPageHeader';
import ProductCatalogue from '@/components/products/ProductCatalogue';
import { draftProducts } from '@/lib/data/draftProducts';

export const metadata: Metadata = {
  title: 'Research Products',
  description: 'Browse the Nova Pure Labs research catalogue by product name, strength or group.',
  alternates: { canonical: 'https://peptidelifewellness.com/products' },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#eaf8fc] text-[#202327]">
      <CompactPageHeader
        eyebrow="Nova Pure Labs"
        title="Research product catalogue"
        description={`Search ${draftProducts.length} products by name or strength. Open a listing for lot details and research references.`}
      />
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <ProductCatalogue products={draftProducts} />
      </section>
    </div>
  );
}
