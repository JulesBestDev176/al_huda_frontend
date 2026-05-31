'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Loader2, Tag } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { HadithCard } from '@/components/hadith/HadithCard';
import { getHadithsByTopic } from '@/lib/api';

export default function TopicDetailPage() {
  const params = useParams<{ topic: string }>();
  const topic = decodeURIComponent(params.topic);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['topic', topic],
    queryFn: () => getHadithsByTopic(topic, { limit: 30 }),
  });

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-2 text-center">
          <Tag size={34} className="mx-auto mb-4" style={{ color: 'var(--gold-soft)' }} />
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-white/70 mb-3">
            Thème
          </span>
          <h1 className="font-extrabold capitalize text-white" style={{ fontSize: 'clamp(26px, 4vw, 44px)' }}>
            {topic}
          </h1>
          {data && (
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,.75)' }}>
              {data.total} hadith{data.total > 1 ? 's' : ''} associé{data.total > 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 md:py-10">
        <Link href="/topics" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--green)]">
          <ArrowLeft size={16} />
          Tous les thèmes
        </Link>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[var(--green)]" size={32} />
          </div>
        )}

        {isError && (
          <div className="hcard mt-8 p-8 text-center text-[var(--daif)]">
            Impossible de charger ce thème.
          </div>
        )}

        {data && (
          <div className="flex flex-col gap-4">
            {data.data.map((hadith, index) => (
              <HadithCard key={hadith._id} hadith={hadith} rank={index} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
