'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { HadithCard } from '@/components/hadith/HadithCard';
import { getHadithsByCollection } from '@/lib/api';
import { COLLECTION_NAMES } from '@/lib/utils';

export default function CollectionDetailPage() {
  const params = useParams<{ name: string }>();
  const name = decodeURIComponent(params.name);
  const title = COLLECTION_NAMES[name] || name;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['collection', name],
    queryFn: () => getHadithsByCollection(name, { limit: 30 }),
  });

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <div className="border-b border-[var(--hair)] bg-[var(--card)]">
        <TopNav active="Collections" />
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 md:py-10">
        <Link href="/collections" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--green)]">
          <ArrowLeft size={16} />
          Toutes les collections
        </Link>
        <span className="eyebrow">Collection</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">{title}</h1>
        {data && <p className="mt-3 text-sm text-[var(--muted)]">{data.total} hadiths dans cette collection</p>}

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[var(--green)]" size={32} />
          </div>
        )}

        {isError && <div className="hcard mt-8 p-8 text-center text-[var(--daif)]">Impossible de charger cette collection.</div>}

        {data && (
          <div className="mt-8 flex flex-col gap-4">
            {data.data.map((hadith, index) => (
              <HadithCard key={hadith._id} hadith={hadith} rank={index} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
