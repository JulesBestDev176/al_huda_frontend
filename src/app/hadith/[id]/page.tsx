import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Check, MessageSquareQuote, Share2, User } from 'lucide-react';
import { getHadith } from '@/lib/api';
import { AuthenticityBadge } from '@/components/hadith/AuthenticityBadge';
import { TopNav } from '@/components/layout/TopNav';
import { COLLECTION_NAMES, narratorHref, reporterFromReference } from '@/lib/utils';

interface Props {
  params: { id: string };
}

function isArabicOnly(text: string): boolean {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (text.match(/[a-zA-ZÀ-ÿ]/g) || []).length;
  return arabicChars > 0 && latinChars === 0;
}

function IsnadChain({ isnad }: { isnad: string }) {
  const parts = isnad.split(/[،,—]+/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) {
    return (
      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }} dir={/[\u0600-\u06FF]/.test(isnad) ? 'rtl' : 'ltr'}>
        {isnad}
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-0">
      {parts.map((name, idx) => (
        <div key={idx} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div
              className="chain-dot mt-1"
              style={{ background: idx === 0 ? 'var(--gold)' : 'var(--green)' }}
            />
            {idx < parts.length - 1 && <div className="chain-line" style={{ minHeight: 28 }} />}
          </div>
          <div style={{ paddingBottom: idx < parts.length - 1 ? 14 : 0 }}>
            <div className="font-bold text-sm" style={{ color: 'var(--ink)' }}>{name}</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              {idx === 0 ? 'Compagnon · rapporteur' : idx === parts.length - 1 ? 'Compilateur' : 'Transmetteur'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function HadithDetailPage({ params }: Props) {
  let hadith;
  try {
    hadith = await getHadith(params.id);
  } catch {
    notFound();
  }

  const collection = COLLECTION_NAMES[hadith.collection] || hadith.collectionLabel;
  const reporter = reporterFromReference(hadith.reference);
  const reporterUrl = reporter ? narratorHref(reporter) : null;
  const narratorUrl = hadith.narrator ? narratorHref(hadith.narrator) : null;
  const gradeColor = { sahih: 'var(--sahih)', sahih_hasan: 'var(--sahih)', hasan: 'var(--hasan)', daif: 'var(--daif)', mawdu: 'var(--daif)', unknown: 'var(--muted)' }[hadith.authenticity.grade] || 'var(--sahih)';
  const gradeBg = { sahih: 'var(--sahih-bg)', sahih_hasan: 'var(--sahih-bg)', hasan: 'var(--hasan-bg)', daif: 'var(--daif-bg)', mawdu: 'var(--daif-bg)', unknown: 'var(--green-tint)' }[hadith.authenticity.grade] || 'var(--sahih-bg)';

  return (
    <main className="min-h-screen pb-24 lg:pb-16" style={{ background: 'var(--paper)' }}>
      <div style={{ background: 'var(--card)', borderBottom: '1px solid var(--hair)' }}>
        <TopNav active="Collections" />
      </div>

      <div className="mx-auto max-w-5xl px-3 pt-4 sm:px-4 sm:pt-6">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 flex-wrap" style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
          <Link href="/search" className="iconbtn" style={{ width: 36, height: 36 }} aria-label="Retour">
            <ArrowLeft size={16} />
          </Link>
          <span>Collections</span>
          <span>/</span>
          <span>{collection}</span>
          <span>/</span>
          <span style={{ color: 'var(--green)' }}>Hadith n° {hadith.numberInCollection}</span>
        </div>

        {/* Arabic feature card */}
        {hadith.textArabic && (
          <section className="pattern-green relative overflow-hidden rounded-[22px] p-5 text-center sm:p-7 md:p-9" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <div className="absolute inset-0" style={{ background: 'radial-gradient(80% 80% at 50% 0%, rgba(212,175,55,.16), transparent 62%)' }} />
            <div className="relative">
              <AuthenticityBadge grade={hadith.authenticity.grade} withFr />
              <div dir="rtl" lang="ar" className="mx-auto mt-4 max-w-4xl space-y-3">
                {hadith.textArabic.split(/\n\n+/).map((para, i) => (
                  <p key={i} className="font-arabic font-bold text-white" style={{ fontSize: 'clamp(17px, 2.2vw, 30px)', lineHeight: 1.8 }}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-4" style={{ color: 'var(--gold-soft)', fontSize: 12, letterSpacing: '.16em' }}>◆ ◆ ◆</div>
            </div>
          </section>
        )}

        {/* Body */}
        <div className="mt-6 grid gap-5 sm:gap-8 lg:grid-cols-[1.45fr_.95fr]">
          {/* Left: French + authenticity */}
          <section>
            <span className="eyebrow">Traduction française</span>
            <div className="mt-4 space-y-3">
              {hadith.textFrench.split(/\n\n+/).map((para, i) => (
                <p key={i} className="leading-relaxed" style={{ fontSize: 'clamp(14.5px, 1.5vw, 17px)', color: 'var(--ink)' }}>
                  {i === 0 ? `« ${para}` : para}{i === hadith.textFrench.split(/\n\n+/).length - 1 ? ' »' : ''}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${hadith.textFrench}\n\n— ${hadith.collectionLabel} n°${hadith.numberInCollection}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ background: 'var(--brand)' }}
              >
                <Share2 size={17} /> Partager
              </a>
              {hadith.sourceUrl && (
                <a
                  href={hadith.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors hover:bg-[var(--green-tint)]"
                  style={{ borderColor: 'var(--hair)', background: 'var(--card)', color: 'var(--green)' }}
                >
                  Source originale
                </a>
              )}
            </div>

            {/* Authenticity panel */}
            <div className="mt-8 rounded-2xl p-6" style={{ background: gradeBg, border: `1px solid ${gradeColor}30` }}>
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: gradeColor }}>
                  <Check size={20} />
                </span>
                <div>
                  <div className="font-extrabold" style={{ color: gradeColor }}>Authenticité</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>Classement indiqué dans la source</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <AuthenticityBadge grade={hadith.authenticity.grade} withFr />
                {hadith.authenticity.scholar && (
                  <span className="text-sm" style={{ color: 'var(--ink-2)' }}>selon {hadith.authenticity.scholar}</span>
                )}
              </div>
            </div>

            {/* Explication des savants */}
            {((hadith.scholarCommentaries && hadith.scholarCommentaries.length > 0) || hadith.commentary) && (
              <div className="mt-8 rounded-2xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--hair)' }}>
                <div className="mb-5 flex items-center gap-3" style={{ color: 'var(--gold-deep)' }}>
                  <MessageSquareQuote size={20} />
                  <span className="eyebrow">Explication des savants</span>
                </div>

                {/* Commentaires structurés par savant */}
                {hadith.scholarCommentaries && hadith.scholarCommentaries.length > 0 ? (
                  <div className="space-y-4">
                    {hadith.scholarCommentaries.filter(c => c.text).map((c, i) => (
                      <div key={i} className="rounded-xl p-4" style={{ background: 'var(--paper)', border: '1px solid var(--hair)' }}>
                        {(c.scholar || c.work) && (
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            {c.scholar && (
                              <span className="font-bold text-sm" style={{ color: 'var(--green)' }}>{c.scholar}</span>
                            )}
                            {c.work && (
                              <span className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: 'var(--green-tint)', color: 'var(--green-soft)' }}>
                                {c.work}
                              </span>
                            )}
                          </div>
                        )}
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.text}</p>
                      </div>
                    ))}
                  </div>
                ) : hadith.commentary ? (
                  /* Fallback : commentary brut si pas de données structurées */
                  <div className="space-y-3">
                    {hadith.commentary.split(/\n\n+/).map((para, i) => (
                      <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{para}</p>
                    ))}
                  </div>
                ) : null}

                {hadith.scholarRef && (
                  <div className="mt-3 rounded-xl px-3 py-2 text-xs font-semibold" style={{ background: 'var(--green-tint)', color: 'var(--green)' }}>
                    Source : {hadith.scholarRef}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Right sidebar */}
          <aside className="space-y-4">
            {/* Reference */}
            <div className="hcard p-5">
              <div className="mb-4 flex items-center gap-2" style={{ color: 'var(--gold-deep)' }}>
                <BookOpen size={17} />
                <span className="eyebrow">Référence</span>
              </div>
              <p className="font-bold" style={{ color: 'var(--ink)' }}>{collection}</p>
              <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>{hadith.bookName}</p>
              <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--green)' }}>
                {hadith.reference || `n° ${hadith.numberInCollection}`}
              </p>
              {reporter && reporterUrl && (
                <Link href={reporterUrl} className="mt-3 inline-flex text-sm font-bold hover:underline" style={{ color: 'var(--gold-deep)' }}>
                  Voir : {reporter}
                </Link>
              )}
            </div>

            {/* Narrator */}
            {hadith.narrator && narratorUrl && (
              <div className="hcard p-5">
                <div className="mb-4 flex items-center gap-2" style={{ color: 'var(--gold-deep)' }}>
                  <User size={17} />
                  <span className="eyebrow">Narrateur</span>
                </div>
                <Link href={narratorUrl} className="font-bold hover:underline" style={{ color: 'var(--green)' }}>
                  {hadith.narrator}
                </Link>
              </div>
            )}

            {/* Isnad chain — hide if purely Arabic */}
            {hadith.isnad && !isArabicOnly(hadith.isnad) && (
              <div className="hcard p-5">
                <div className="mb-4 flex items-center gap-2" style={{ color: 'var(--gold-deep)' }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12h6"/><path d="M8 8a4 4 0 0 0 0 8h1"/><path d="M16 8a4 4 0 0 1 0 8h-1"/>
                  </svg>
                  <span className="eyebrow">Chaîne (Isnād)</span>
                </div>
                <IsnadChain isnad={hadith.isnad} />
              </div>
            )}

            {/* Topics */}
            {hadith.topics && hadith.topics.length > 0 && (
              <div className="hcard p-5">
                <span className="eyebrow">Thèmes</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hadith.topics.map((topic) => (
                    <Link
                      key={topic}
                      href={`/topics/${encodeURIComponent(topic)}`}
                      className="rounded-full px-3 py-1 text-sm font-bold transition-colors hover:opacity-80"
                      style={{ background: 'var(--green-tint)', color: 'var(--green)' }}
                    >
                      {topic}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
