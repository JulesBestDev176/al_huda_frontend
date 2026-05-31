'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Brain, Filter, Loader2, Quote, X } from 'lucide-react';
import Link from 'next/link';
import { SearchBar } from '@/components/search/SearchBar';
import { HadithCard } from '@/components/hadith/HadithCard';
import { TopNav } from '@/components/layout/TopNav';
import { SearchFilters } from '@/components/search/SearchFilters';
import { searchHadiths } from '@/lib/api';
import type { SearchResponse } from '@/lib/api';

function SearchSummary({ data }: { data: SearchResponse }) {
  if (!data.summary) return null;
  return (
    <div className="mb-5 rounded-2xl border border-[rgba(212,175,55,.34)] bg-[var(--card)] p-5 shadow-[var(--shadow-sm)]">
      <div className="mb-3 flex items-center gap-2" style={{ color: 'var(--gold-deep)' }}>
        <Brain size={18} />
        <span className="eyebrow">Résumé</span>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>{data.summary.text}</p>
      {data.summary.keyPoints.length > 0 && (
        <div className="mt-4 grid gap-2">
          {data.summary.keyPoints.map((point) => (
            <div key={point} className="flex gap-2 rounded-xl p-3 text-xs leading-relaxed" style={{ background: 'var(--paper-2)', color: 'var(--ink-2)' }}>
              <Quote size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--gold-deep)' }} />
              <span>{point}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [grade, setGrade] = useState('');
  const [narrator, setNarrator] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const hasFilters = !!grade || !!narrator;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['search', q, grade, narrator],
    queryFn: () => searchHadiths({ q, grade: grade || undefined, narrator: narrator || undefined }),
    enabled: !!q,
  });

  if (!q) {
    return (
      <div className="hcard py-16 text-center">
        <p className="text-lg font-bold" style={{ color: 'var(--ink)' }}>Entrez une recherche ci-dessus</p>
        <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          Ex : « comment traiter ses parents » ou « صلاة الفجر »
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      {/* Sidebar filters — desktop only */}
      <aside className="hidden lg:block">
        <div className="sticky top-5">
          <SearchFilters grade={grade} onGradeChange={setGrade} narrator={narrator} onNarratorChange={setNarrator} />
        </div>
      </aside>

      {/* Results */}
      <section>
        {/* Mobile / tablet filter toggle */}
        <div className="mb-4 flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors"
            style={{
              background: hasFilters ? 'var(--green)' : 'var(--card)',
              color: hasFilters ? '#fff' : 'var(--ink)',
              border: '1px solid var(--hair)',
            }}
          >
            <Filter size={15} />
            Filtres{hasFilters ? ' actifs' : ''}
          </button>
          {hasFilters && (
            <button
              onClick={() => { setGrade(''); setNarrator(''); }}
              className="flex items-center gap-1 text-sm font-semibold"
              style={{ color: 'var(--muted)' }}
            >
              <X size={13} /> Effacer
            </button>
          )}
        </div>

        {/* Mobile filters panel */}
        {showMobileFilters && (
          <div className="mb-5 lg:hidden">
            <SearchFilters grade={grade} onGradeChange={setGrade} narrator={narrator} onNarratorChange={setNarrator} />
          </div>
        )}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm" style={{ color: 'var(--ink-2)' }}>
            {data ? (
              <>
                <b style={{ color: 'var(--green)' }}>{data.total}</b>{' '}
                résultat{data.total > 1 ? 's' : ''} pour « {q} »
              </>
            ) : (
              <>Recherche pour « {q} »</>
            )}
          </p>
          <span className="text-sm font-semibold" style={{ color: 'var(--muted)' }}>
            Trier : Pertinence
          </span>
        </div>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin" size={32} style={{ color: 'var(--green)' }} />
          </div>
        )}

        {isError && (
          <div className="hcard p-8 text-center" style={{ color: 'var(--daif)' }}>
            Erreur lors de la recherche.
          </div>
        )}

        {data && data.results.length === 0 && (
          <div className="hcard p-8 text-center">
            <p className="text-lg font-bold" style={{ color: 'var(--ink)' }}>Aucun résultat pour « {q} »</p>
            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
              Essayez avec d'autres mots ou en arabe.
            </p>
          </div>
        )}

        {data && data.results.length > 0 && (
          <>
            <SearchSummary data={data} />
            <div className="flex flex-col gap-4">
              {data.results.map((item, i) => (
                <HadithCard key={item.hadith._id} hadith={item.hadith} rank={i} matchType={item.matchType} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function SearchHeader() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';

  return (
    <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
      <TopNav onGreen />
      <div className="mx-auto max-w-3xl px-4 pb-7">
        <SearchBar defaultValue={q} size="normal" />
      </div>
      {q && (
        <div className="mx-auto max-w-3xl px-4 pb-4 flex items-center gap-3">
          <Link href="/" className="iconbtn on-green" style={{ width: 36, height: 36 }} aria-label="Retour">
            <ArrowLeft size={17} />
          </Link>
          <span style={{ color: 'rgba(255,255,255,.8)', fontSize: 13, fontWeight: 600 }}>
            Résultats pour <b style={{ color: '#fff' }}>« {q} »</b>
          </span>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen pb-24 lg:pb-0" style={{ background: 'var(--paper)' }}>
      <Suspense fallback={<div className="h-36 pattern-green" />}>
        <SearchHeader />
      </Suspense>
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <Suspense fallback={<div className="flex justify-center py-16"><Loader2 className="animate-spin" /></div>}>
          <SearchResults />
        </Suspense>
      </div>
    </main>
  );
}
