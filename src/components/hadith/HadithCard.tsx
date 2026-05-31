'use client';

import Link from 'next/link';
import { Bookmark, ChevronRight } from 'lucide-react';
import { AuthenticityBadge } from './AuthenticityBadge';
import { ShareButton } from './ShareButton';
import { cleanNarratorName, cn, truncate, COLLECTION_NAMES, narratorHref } from '@/lib/utils';
import type { Hadith } from '@/lib/api';

// Si le texte commence par "Rapporté par X :" ou "D'après X :", s'arrêter au nom du narrateur
function cardPreview(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  const match = clean.match(/^((?:D['']après|Rapporté par)\s[^:]{3,100?})\s*:/i);
  if (match) return match[1].trim();
  return truncate(clean, 160);
}

interface Props {
  hadith: Hadith;
  rank?: number;
  matchType?: 'vector' | 'text' | 'hybrid';
  className?: string;
}

export function HadithCard({ hadith, rank, matchType, className }: Props) {
  const collection = COLLECTION_NAMES[hadith.collection] || hadith.collectionLabel;
  const topicLabel = hadith.topics?.[0] || '';
  const narratorName = cleanNarratorName(hadith.narrator);
  const narratorUrl = hadith.narrator ? narratorHref(hadith.narrator) : null;

  return (
    <article
      className={cn('hcard grid transition-transform hover:-translate-y-0.5 lg:grid-cols-[1fr_1.05fr]', className)}
    >
      {/* Arabic side */}
      <div className="min-w-0 p-4 sm:p-5 lg:border-r lg:border-[var(--hair)]" style={{ background: 'linear-gradient(180deg, rgba(234,241,237,.4), transparent)' }}>
        <div className="mb-4 flex items-center justify-between gap-2">
          <AuthenticityBadge grade={hadith.authenticity.grade} />
          {topicLabel && (
            <span className="eyebrow" style={{ fontSize: 11 }}>{topicLabel}</span>
          )}
        </div>
        {hadith.textArabic ? (
          <p dir="rtl" lang="ar" className="hcard__ar" style={{ fontSize: 'clamp(19px, 2.6vw, 23px)', lineHeight: 1.9, margin: 0 }}>
            {truncate(hadith.textArabic, 300)}
          </p>
        ) : (
          <p className="text-sm italic text-[var(--muted)]">Texte arabe non disponible</p>
        )}
      </div>

      {/* French side */}
      <div className="flex min-w-0 flex-col border-t border-[var(--hair)] p-4 sm:p-5 lg:border-t-0">
        <p className="hcard__fr flex-1" style={{ fontSize: 15.5, lineHeight: 1.6 }}>
          « {cardPreview(hadith.textFrench)} »
        </p>

        {narratorName && narratorName !== 'Non précisé' && (
          <p className="mt-3 text-xs text-[var(--muted)]">
            Rapporté par{' '}
            {narratorUrl ? (
              <Link href={narratorUrl} className="font-bold text-[var(--green)] hover:underline">
                {narratorName}
              </Link>
            ) : (
              <span className="font-bold text-[var(--green)]">{narratorName}</span>
            )}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-3 border-t border-[var(--hair)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="hcard__src min-w-0 text-sm font-semibold">
            <span className="text-[var(--green)]">{collection}</span>
            {hadith.numberInCollection && ` · n° ${hadith.numberInCollection}`}
          </span>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button className="iconbtn" style={{ width: 36, height: 36, borderRadius: 10 }} type="button" aria-label="Enregistrer">
              <Bookmark size={15} />
            </button>
            <ShareButton hadith={hadith} />
            <Link
              href={`/hadith/${hadith._id}`}
              className="inline-flex items-center gap-1 rounded-[10px] px-3 py-2 text-sm font-bold text-[var(--green)] transition-colors"
              style={{ background: 'var(--green-tint)' }}
            >
              Détails <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
