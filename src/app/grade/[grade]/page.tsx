'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { HadithCard } from '@/components/hadith/HadithCard';
import { getHadithsByGrade } from '@/lib/api';

const GRADE_INFO: Record<string, { label: string; sub: string; color: string; arabicLabel: string }> = {
  sahih:       { label: 'Sahih',      sub: 'Authentique',          color: 'var(--sahih)',  arabicLabel: 'صحيح' },
  sahih_hasan: { label: 'Sahih Hasan',sub: 'Authentique / Bon',    color: 'var(--sahih)',  arabicLabel: 'صحيح حسن' },
  hasan:       { label: 'Hasan',      sub: 'Bon',                  color: 'var(--hasan)',  arabicLabel: 'حسن' },
  daif:        { label: "Da'if",      sub: 'Faible',               color: 'var(--daif)',   arabicLabel: 'ضعيف' },
  mawdu:       { label: 'Mawdou',     sub: 'Inventé / Fabriqué',   color: '#9b2226',       arabicLabel: 'موضوع' },
};

export default function GradePage() {
  const params = useParams<{ grade: string }>();
  const grade = params.grade;
  const info = GRADE_INFO[grade];

  const { data, isLoading, isError } = useQuery({
    queryKey: ['grade', grade],
    queryFn: () => getHadithsByGrade(grade, { limit: 30 }),
    enabled: !!grade,
  });

  if (!info) {
    return (
      <main className="min-h-screen bg-[var(--paper)]">
        <div style={{ background: 'var(--card)', borderBottom: '1px solid var(--hair)' }}>
          <TopNav />
        </div>
        <div className="mx-auto max-w-4xl px-4 py-16 text-center" style={{ color: 'var(--muted)' }}>
          Grade inconnu.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-2">
          <Link href="/search" className="mb-4 inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'rgba(255,255,255,.75)' }}>
            <ArrowLeft size={15} /> Retour
          </Link>

          <div className="flex items-start gap-4 sm:items-center">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl" style={{ background: 'rgba(255,255,255,.15)' }}>
              <ShieldCheck size={26} style={{ color: 'var(--gold-soft)' }} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: info.color }}>
                  {info.label}
                </span>
                <span className="font-arabic text-xl" style={{ color: 'var(--gold-soft)' }}>{info.arabicLabel}</span>
              </div>
              <h1 className="mt-1 text-2xl font-black leading-tight text-white sm:text-3xl">{info.sub}</h1>
              {data && (
                <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,.7)' }}>
                  {data.total} hadith{data.total > 1 ? 's' : ''} dans la base
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[var(--green)]" size={32} />
          </div>
        )}

        {isError && (
          <div className="hcard p-8 text-center" style={{ color: 'var(--daif)' }}>
            Erreur lors du chargement.
          </div>
        )}

        {data && data.data.length === 0 && (
          <div className="hcard p-8 text-center">
            <p className="font-bold text-[var(--ink)]">Aucun hadith trouvé pour ce grade.</p>
          </div>
        )}

        {data && data.data.length > 0 && (
          <div className="flex flex-col gap-4">
            {data.data.map((hadith, i) => (
              <HadithCard key={hadith._id} hadith={hadith} rank={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
