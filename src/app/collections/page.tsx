'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { BookOpen, Loader2 } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { getCollections, getTopics } from '@/lib/api';
import { COLLECTION_NAMES } from '@/lib/utils';

export default function CollectionsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
  });
  const { data: topics } = useQuery({
    queryKey: ['topics'],
    queryFn: getTopics,
  });

  return (
    <main className="min-h-screen pb-24 lg:pb-0" style={{ background: 'var(--paper)' }}>
      {/* Header green — identique aux autres pages */}
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen active="Collections" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-2 text-center">
          <BookOpen size={34} className="mx-auto mb-4" style={{ color: 'var(--gold-soft)' }} />
          <h1 className="font-extrabold text-white" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>
            Bibliothèque islamique
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,.75)' }}>
            Retrouvez les thèmes et les recueils de hadiths disponibles.
          </p>
        </div>
      </div>

      <div>
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          {topics && topics.length > 0 && (
            <section>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="eyebrow">Thèmes</span>
                  <h2 className="mt-2 text-2xl font-extrabold text-[var(--ink)]">Explorer par sujet</h2>
                </div>
                <Link href="/topics" className="text-sm font-bold text-[var(--green)]">
                  Voir tous
                </Link>
              </div>
              <div className="flex flex-wrap gap-3">
                {topics.map((topic) => (
                  <Link
                    key={topic}
                    href={`/topics/${encodeURIComponent(topic)}`}
                    className="rounded-full border border-[var(--hair)] bg-[var(--card)] px-5 py-3 text-sm font-bold text-[var(--green)] shadow-[var(--shadow-sm)] transition-transform hover:-translate-y-0.5"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-12">
            <div className="mb-5">
              <span className="eyebrow">Recueils</span>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--ink)]">Collections de hadiths</h2>
            </div>

          {isLoading && (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin" size={32} style={{ color: 'var(--green)' }} />
            </div>
          )}
          {isError && (
            <div className="hcard mt-8 p-8 text-center" style={{ color: 'var(--daif)' }}>
              Impossible de charger les collections.
            </div>
          )}

          {data && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((c) => (
                <Link
                  key={c._id}
                  href={`/collections/${c._id}`}
                  className="hcard group p-5 transition-transform hover:-translate-y-0.5"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl shrink-0"
                      style={{ background: 'var(--green-tint)', color: 'var(--green)' }}
                    >
                      <BookOpen size={22} />
                    </span>
                    {c.sahihCount > 0 && (
                      <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'var(--sahih-bg)', color: 'var(--sahih)' }}>
                        {c.sahihCount} sahih
                      </span>
                    )}
                  </div>
                  <h2 className="font-extrabold text-lg transition-colors group-hover:text-[var(--green)]" style={{ color: 'var(--ink)' }}>
                    {COLLECTION_NAMES[c._id] || c.label}
                  </h2>
                  <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>{c.total} hadiths disponibles</p>
                </Link>
              ))}
            </div>
          )}
          </section>
        </div>
      </div>
    </main>
  );
}
