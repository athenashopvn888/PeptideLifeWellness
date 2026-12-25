import type { Metadata } from 'next';
import CertificateLookup from './CertificateLookup';
import Link from 'next/link';
import { ArrowRight, SearchCheck } from 'lucide-react';
import CompactPageHeader from '@/components/layout/CompactPageHeader';
import { draftProducts, postedCoaCount } from '@/lib/data/draftProducts';

export const metadata: Metadata = {
  title: 'Certificate of Analysis Library',
  description: 'Check Nova Pure Labs Certificate of Analysis availability by product and review how to match a certificate to its batch or lot.',
  alternates: { canonical: 'https://peptidelifewellness.com/coa' },
};

const matchingSteps = [
  ['Choose the product', 'Open the certificate listed for the exact product and strength.'],
  ['Match the batch or lot', 'Confirm the identifier on the certificate matches the product record or vial.'],
  ['Review the test details', 'Check the laboratory, testing date, methods, and reported results on the original document.'],
];

export default async function CoaLibraryPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product: slug } = await searchParams;
  const availableCount = postedCoaCount();

  return (
    <div className="min-h-screen bg-[#eaf8fc] text-[#18222a]">
      <CompactPageHeader
        eyebrow="Documentation centre"
        title="Certificate of Analysis Library"
        description="Search by product or enter the full lot number printed on your vial. “Certificate pending” means no report is currently published."
        aside={
          <div className="grid w-full max-w-sm grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#c5d7e0] bg-[#c5d7e0]">
            <div className="bg-white px-4 py-3"><p className="text-2xl font-black text-[#13283b]">{draftProducts.length}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#617b8a]">Catalogue items</p></div>
            <div className="bg-white px-4 py-3"><p className="text-2xl font-black text-[#13283b]">{availableCount} of {draftProducts.length}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#617b8a]">COAs posted</p></div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <CertificateLookup key={slug} initialSlug={slug} />
      </section>

      <section className="border-y border-[#b8d4df] bg-[linear-gradient(135deg,#d8edf4,#f8fdff)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#526f82]">How to read a certificate</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">Three checks before you rely on a document</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {matchingSteps.map(([title, detail], index) => (
              <article key={title} className="rounded-2xl border border-white bg-white/75 p-5 shadow-[0_14px_35px_rgba(6,27,58,.07)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#123d63] text-sm font-black text-white">{index + 1}</div>
                <h3 className="mt-4 font-black text-[#18222a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#607078]">{detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#a9c5d0] bg-[#eef9fc] p-4 text-sm leading-6 text-[#52646f]"><SearchCheck className="mt-0.5 shrink-0 text-[#123d63]" size={20} /><p>A COA is not interchangeable between products or batches. If the identifiers do not match, treat the document as unrelated to that item.</p></div>
        </div>
      </section>

      <section className="bg-[#061b3a] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-5 text-2xl font-black">Certificate questions</h2>
          {[
            ['What is a certificate of analysis?', 'A COA is a laboratory report for a specific sample. It lists the tests performed and the results reported for that sample.'],
            ['Where is the lot number?', 'Look for LOT or Batch on the vial or packaging. Enter the entire code, including hyphens. A CAS number identifies a substance and cannot identify a batch.'],
            ['What does “Certificate pending” mean?', 'There is no published certificate for this listing. This status gives no information about testing progress or results.'],
            ['What if the details differ?', 'Check the product name, strength and lot together. If any differ, contact us with the details from your label before relying on the report.'],
          ].map(([question, answer]) => (
            <details key={question} className="border-t border-white/25 py-4">
              <summary className="cursor-pointer font-bold">{question}</summary>
              <p className="mt-2 leading-7 text-[#d8edf4]">{answer}</p>
            </details>
          ))}
          <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-bold underline">Contact us <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
