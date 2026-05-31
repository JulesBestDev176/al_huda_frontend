import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Library, ScrollText, UserRound } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { HadithCard } from '@/components/hadith/HadithCard';
import { getNarratorProfile } from '@/lib/api';
import { cleanNarratorName, GRADE_CONFIG } from '@/lib/utils';

interface Props {
  params: { name: string };
}

export default async function NarratorPage({ params }: Props) {
  const name = cleanNarratorName(decodeURIComponent(params.name));
  if (!name) redirect('/narrators');

  let profile;
  try {
    profile = await getNarratorProfile(name);
  } catch {
    redirect('/narrators');
  }

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-16">
      <div className="border-b border-[var(--hair)] bg-[var(--card)]">
        <TopNav active="Collections" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-7">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
          <Link href="/search" className="iconbtn h-9 w-9" aria-label="Retour">
            <ArrowLeft size={17} />
          </Link>
          <span>Personnes</span>
          <span>/</span>
          <span className="text-[var(--green)]">{profile.name}</span>
        </div>

        <section className="pattern-green relative overflow-hidden rounded-[26px] p-7 shadow-[var(--shadow-lg)] md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_80%_0%,rgba(212,175,55,.18),transparent_62%)]" />
          <div className="relative max-w-3xl">
            <div className="mb-4 inline-grid h-14 w-14 place-items-center rounded-2xl bg-white/12 text-[var(--gold-soft)]">
              <UserRound size={28} />
            </div>
            <p className="font-arabic text-2xl text-[var(--gold-soft)]">ترجمة الراوي</p>
            <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">{profile.name}</h1>
            <p className="mt-3 text-sm font-bold text-white/75">{profile.role}</p>
            {profile.aliases.length > 1 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {profile.aliases.slice(0, 8).map((alias) => (
                  <span key={alias} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white/80">
                    {alias}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_340px]">
          <section className="space-y-5">
            <div className="hcard p-6">
              <div className="mb-4 flex items-center gap-2 text-[var(--gold-deep)]">
                <ScrollText size={18} />
                <span className="eyebrow">Biographie</span>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink)]">{profile.biography}</p>
            </div>

            <div className="hcard p-6">
              <div className="mb-4 flex items-center gap-2 text-[var(--gold-deep)]">
                <Library size={18} />
                <span className="eyebrow">Bibliographie</span>
              </div>
              {profile.bibliography.length > 0 ? (
                <div className="grid gap-2">
                  {profile.bibliography.map((item) => (
                    <div key={item} className="rounded-xl bg-[var(--paper-2)] px-4 py-3 text-sm font-bold text-[var(--ink)]">
                      {item}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)]">Bibliographie détaillée à enrichir depuis des sources biographiques fiables.</p>
              )}
            </div>

            {profile.corpus.hadiths.length > 0 && (
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="eyebrow">Hadiths associés</span>
                  <span className="text-sm font-bold text-[var(--muted)]">{profile.corpus.totalHadiths} dans le corpus</span>
                </div>
                <div className="grid gap-4">
                  {profile.corpus.hadiths.map((hadith, index) => (
                    <HadithCard key={hadith._id} hadith={hadith} rank={index} />
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-4">
            <div className="hcard p-5">
              <div className="mb-4 flex items-center gap-2 text-[var(--gold-deep)]">
                <BookOpen size={18} />
                <span className="eyebrow">Corpus</span>
              </div>
              <p className="text-4xl font-black text-[var(--green)]">{profile.corpus.totalHadiths}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">hadiths liés dans la base</p>
            </div>

            {profile.corpus.collections.length > 0 && (
              <div className="hcard p-5">
                <span className="eyebrow">Collections</span>
                <div className="mt-4 space-y-3">
                  {profile.corpus.collections.map((collection) => (
                    <Link key={collection._id} href={`/collections/${collection._id}`} className="flex items-center justify-between gap-3 rounded-xl bg-[var(--paper-2)] px-3 py-2 text-sm font-bold text-[var(--ink)]">
                      <span>{collection.label}</span>
                      <span className="text-[var(--green)]">{collection.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {profile.corpus.grades.length > 0 && (
              <div className="hcard p-5">
                <span className="eyebrow">Authenticité</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.corpus.grades.map((grade) => (
                    <span key={grade._id} className="rounded-full border border-[var(--hair)] bg-[var(--card)] px-3 py-1 text-xs font-bold text-[var(--ink-2)]">
                      {GRADE_CONFIG[grade._id as keyof typeof GRADE_CONFIG]?.label || grade._id}: {grade.count}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="hcard p-5">
              <span className="eyebrow">Sources</span>
              <div className="mt-4 space-y-2">
                {profile.sources.map((source) => (
                  <p key={source} className="text-sm font-semibold text-[var(--ink-2)]">{source}</p>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
