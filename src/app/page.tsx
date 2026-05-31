import { Suspense } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, Clock, Search, Share2, Sun, Users } from 'lucide-react';
import { SearchBar } from '@/components/search/SearchBar';
import { HadithCard } from '@/components/hadith/HadithCard';
import { AuthenticityBadge } from '@/components/hadith/AuthenticityBadge';
import { TopNav } from '@/components/layout/TopNav';
import { getCollections, getRandomHadith, getRecentHadiths, getNarrators } from '@/lib/api';
import { cleanNarratorName, COLLECTION_NAMES, narratorHref } from '@/lib/utils';

const QUICK_SEARCHES = ['La prière', 'Les parents', 'Le jeûne', "L'aumône", 'Le voisin', 'La patience'];

async function HadithDuJour() {
  try {
    const hadith = await getRandomHadith();
    const narratorName = cleanNarratorName(hadith.narrator);
    const narratorUrl = hadith.narrator ? narratorHref(hadith.narrator) : null;
    return (
      <article className="hcard grid overflow-hidden lg:grid-cols-[1.08fr_1fr]">
        <div className="pattern-green relative flex min-h-[320px] flex-col justify-center overflow-hidden p-8 md:p-11">
          <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_80%_10%,rgba(212,175,55,.16),transparent_60%)]" />
          <div className="relative">
            <AuthenticityBadge grade={hadith.authenticity.grade} />
            {hadith.textArabic && (
              <p dir="rtl" lang="ar" className="mt-6 line-clamp-4 text-right font-arabic text-2xl font-bold leading-loose text-white sm:text-3xl">
                {hadith.textArabic}
              </p>
            )}
          </div>
        </div>
        <div className="relative flex flex-col justify-center p-8 md:p-11">
          <div className="pointer-events-none absolute left-6 top-6 font-serif text-8xl leading-none text-[var(--brand)] opacity-10">
            "
          </div>
          <span className="eyebrow relative z-10">Traduction française</span>
          
          <blockquote className="relative z-10 mt-6 line-clamp-5 font-serif text-xl italic leading-relaxed text-[var(--ink)] md:text-[22px] md:leading-[1.8]">
            « {hadith.textFrench} »
          </blockquote>
          
          <div className="relative z-10 mt-8 flex items-center gap-4">
            <div className="h-10 w-1 rounded-full bg-[var(--gold)]"></div>
            <div className="flex flex-col">
              {narratorName && narratorName !== 'Non précisé' && (
                <span className="text-sm font-bold text-white/90">
                  Rapporté par{' '}
                  {narratorUrl ? (
                    <Link href={narratorUrl} className="text-[var(--gold-soft)] hover:underline">
                      {narratorName}
                    </Link>
                  ) : (
                    <span className="text-[var(--gold-soft)]">{narratorName}</span>
                  )}
                </span>
              )}
              <span className="mt-1 text-xs font-semibold text-white/65">
                {COLLECTION_NAMES[hadith.collection] || hadith.collectionLabel}
                {hadith.numberInCollection && ` · Hadith n° ${hadith.numberInCollection}`}
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={`/hadith/${hadith._id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[var(--brand)]/20 transition-transform hover:-translate-y-0.5 hover:shadow-xl"
            >
              Lire en entier <ChevronRight size={16} />
            </Link>
            <button className="iconbtn h-12 w-12 border border-[var(--hair)] bg-transparent hover:bg-[var(--paper-2)]" type="button" aria-label="Partager">
              <Share2 size={18} className="text-[var(--ink-2)]" />
            </button>
          </div>
        </div>
      </article>
    );
  } catch {
    return <HadithCard hadith={fallbackHadith} className="mx-auto max-w-3xl" />;
  }
}

async function RecentHadiths() {
  try {
    const hadiths = await getRecentHadiths(6);
    if (!hadiths.length) return null;
    return (
      <div className="flex flex-col gap-4">
        {hadiths.map((hadith, i) => (
          <HadithCard key={hadith._id} hadith={hadith} rank={i} />
        ))}
      </div>
    );
  } catch {
    return null;
  }
}

async function TopNarrators() {
  try {
    const result = await getNarrators({ limit: 12 });
    if (!result.data.length) return null;
    return (
      <div className="flex flex-wrap gap-2">
        {result.data.map((n) => (
          <Link
            key={n._id}
            href={`/narrators/${encodeURIComponent(n._id)}`}
            className="rounded-full border px-4 py-2 text-sm font-bold transition-colors hover:bg-[var(--green-tint)] hover:border-[var(--green)] hover:text-[var(--green)]"
            style={{ borderColor: 'var(--hair)', color: 'var(--ink-2)', background: 'var(--card)' }}
          >
            {n._id}
            <span className="ml-2 text-xs font-semibold" style={{ color: 'var(--muted)' }}>{n.count}</span>
          </Link>
        ))}
        <Link
          href="/narrators"
          className="rounded-full border border-[var(--green)] px-4 py-2 text-sm font-bold text-[var(--green)] transition-colors hover:bg-[var(--green-tint)]"
        >
          Voir tous →
        </Link>
      </div>
    );
  } catch {
    return null;
  }
}

async function CollectionsGrid() {
  try {
    const collections = await getCollections();
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {collections.slice(0, 8).map((c) => (
          <Link key={c._id} href={`/collections/${c._id}`} className="hcard p-4 transition-transform hover:-translate-y-0.5">
            <BookOpen size={20} className="mb-3 text-[var(--green)]" />
            <p className="text-sm font-bold leading-tight text-[var(--ink)]">{COLLECTION_NAMES[c._id] || c.label}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{c.total} hadiths</p>
          </Link>
        ))}
      </div>
    );
  } catch {
    return null;
  }
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      <section className="pattern-stars relative overflow-hidden pb-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_-5%,rgba(212,175,55,.20),transparent_60%)]" />
        <TopNav onGreen active="Accueil" />
        <div className="relative mx-auto max-w-4xl px-4 pt-10 text-center md:pt-14">
          <div className="font-arabic text-4xl leading-none text-[var(--gold)]">﷽</div>
          <h1 className="mt-7 font-extrabold leading-tight tracking-tight text-white"
            style={{ fontSize: 'clamp(28px, 6vw, 68px)' }}>
            Trouvez la parole authentique du Prophète{' '}
            <span className="font-arabic" style={{ color: 'var(--gold-soft)' }}>ﷺ</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Recherchez parmi des milliers de hadiths vérifiés, traduits en français et classés par authenticité.
          </p>
          <div className="mx-auto mt-9 max-w-2xl">
            <SearchBar size="hero" autoFocus />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="self-center text-sm font-semibold text-white/60">Populaires :</span>
            {QUICK_SEARCHES.map((s) => (
              <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                {s}
              </Link>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-px left-0 right-0 h-16 scale-x-150 rounded-t-[100%] bg-[var(--paper)]" />
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 md:py-14">
        <section>
          <div className="divider mb-6 justify-center">
            <span className="inline-flex items-center gap-2 text-[var(--gold-deep)]">
              <Sun size={18} />
              <span className="eyebrow text-sm">Hadith du jour</span>
            </span>
          </div>
          <Suspense fallback={<div className="h-72 rounded-2xl bg-[var(--green-tint)] animate-pulse" />}>
            <HadithDuJour />
          </Suspense>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[var(--gold-deep)]">
              <BookOpen size={18} />
              <span className="eyebrow text-sm">Collections</span>
            </span>
            <Link href="/collections" className="text-sm font-bold text-[var(--green)]">
              Voir tout
            </Link>
          </div>
          <Suspense fallback={<div className="h-36 rounded-2xl bg-[var(--green-tint)] animate-pulse" />}>
            <CollectionsGrid />
          </Suspense>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[var(--gold-deep)]">
              <Users size={18} />
              <span className="eyebrow text-sm">Rapporteurs</span>
            </span>
            <Link href="/narrators" className="text-sm font-bold text-[var(--green)]">
              Voir tous
            </Link>
          </div>
          <Suspense fallback={<div className="h-16 rounded-2xl bg-[var(--green-tint)] animate-pulse" />}>
            <TopNarrators />
          </Suspense>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[var(--gold-deep)]">
              <Clock size={18} />
              <span className="eyebrow text-sm">Hadiths récents</span>
            </span>
          </div>
          <Suspense fallback={<div className="h-48 rounded-2xl bg-[var(--green-tint)] animate-pulse" />}>
            <RecentHadiths />
          </Suspense>
        </section>

        <section className="pattern-green overflow-hidden rounded-[26px] px-6 py-8 text-center shadow-[var(--shadow-lg)] md:px-10">
          <Search size={32} className="mx-auto mb-4 text-[var(--gold-soft)]" />
          <h2 className="text-xl font-bold text-white">Posez une question naturelle</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
            Cherchez un thème, une situation quotidienne ou un mot arabe. La recherche vous ramène vers les hadiths les plus pertinents.
          </p>
          <Link href="/search" className="mt-6 inline-flex rounded-xl bg-[var(--gold)] px-6 py-3 text-sm font-extrabold text-[#1a1a2e]">
            Commencer la recherche
          </Link>
        </section>
      </div>
    </main>
  );
}

const fallbackHadith = {
  _id: 'fallback',
  number: 1,
  numberInCollection: '1',
  textFrench: 'Les actions ne valent que par les intentions.',
  textArabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
  narrator: 'Omar ibn al-Khattab',
  collection: 'bukhari',
  collectionLabel: 'Sahih al-Bukhari',
  bookName: 'Début de la révélation',
  authenticity: { grade: 'sahih' as const, score: 100 },
  topics: ['intention', 'actions'],
  reference: '',
  sourceUrl: '',
  views: 0,
};
