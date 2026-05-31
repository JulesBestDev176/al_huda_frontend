'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Loader2, Tags } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { getTopics } from '@/lib/api';

export default function TopicsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['topics'],
    queryFn: getTopics,
  });

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <div className="pattern-green">
        <TopNav onGreen />
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-6 text-center">
          <Tags className="mx-auto mb-4 text-[var(--gold-soft)]" size={34} />
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">Explorer par thème</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
            Retrouvez les hadiths par sujet : prière, famille, commerce, science, patience et vie quotidienne.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-9">
        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[var(--green)]" size={32} />
          </div>
        )}

        {isError && <div className="hcard p-8 text-center text-[var(--daif)]">Impossible de charger les thèmes.</div>}

        {data && (
          <div className="flex flex-wrap gap-3">
            {data.map((topic) => (
              <Link key={topic} href={`/topics/${encodeURIComponent(topic)}`} className="rounded-full border border-[var(--hair)] bg-[var(--card)] px-5 py-3 text-sm font-bold text-[var(--green)] shadow-[var(--shadow-sm)] transition-transform hover:-translate-y-0.5">
                {topic}
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
