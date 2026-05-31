'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Loader2, Search, Users } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { getNarrators } from '@/lib/api';

export default function NarratorsPage() {
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['narrators'],
    queryFn: () => getNarrators({ limit: 200 }),
  });

  const narrators = data?.data ?? [];
  const filtered = search.trim()
    ? narrators.filter((n) => n._id.toLowerCase().includes(search.toLowerCase()))
    : narrators;

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen active="Collections" />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-2">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(255,255,255,.15)', color: 'rgba(255,255,255,.85)' }}>
            <Users size={13} /> Rapporteurs
          </div>
          <h1 className="text-3xl font-black leading-tight text-white md:text-4xl">Hadiths par Rapporteur</h1>
          <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,.7)' }}>
            Parcourez les hadiths selon leur narrateur (sahabi ou tabi'i)
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)' }}>
            <Search size={18} style={{ color: 'rgba(255,255,255,.6)' }} />
            <input
              type="text"
              placeholder="Rechercher un rapporteur..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm font-semibold text-white placeholder:text-white/50 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[var(--green)]" size={32} />
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <>
            <p className="mb-5 text-sm font-semibold text-[var(--muted)]">
              <b className="text-[var(--green)]">{filtered.length}</b> rapporteur{filtered.length > 1 ? 's' : ''}
              {search && ` pour « ${search} »`}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((narrator) => (
                <Link
                  key={narrator._id}
                  href={`/narrators/${encodeURIComponent(narrator._id)}`}
                  className="hcard flex items-center justify-between gap-4 p-4 transition-shadow hover:shadow-[var(--shadow-md)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-black text-white"
                      style={{ background: 'var(--green)' }}
                    >
                      {narrator._id.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--ink)] leading-snug">{narrator._id}</div>
                      <div className="text-xs text-[var(--muted)]">{narrator.count} hadith{narrator.count > 1 ? 's' : ''}</div>
                    </div>
                  </div>
                  <ArrowRight size={16} style={{ color: 'var(--muted)', flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </>
        )}

        {!isLoading && filtered.length === 0 && search && (
          <div className="hcard p-8 text-center">
            <p className="font-bold text-[var(--ink)]">Aucun rapporteur trouvé pour « {search} »</p>
          </div>
        )}
      </div>
    </main>
  );
}
