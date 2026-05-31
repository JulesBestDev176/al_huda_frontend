'use client';

import { Share2 } from 'lucide-react';
import type { Hadith } from '@/lib/api';
import { COLLECTION_NAMES } from '@/lib/utils';

interface Props {
  hadith: Hadith;
  variant?: 'icon' | 'button';
}

export function ShareButton({ hadith, variant = 'icon' }: Props) {
  const share = async () => {
    const collection = COLLECTION_NAMES[hadith.collection] || hadith.collectionLabel;
    const text = `${hadith.textFrench}\n\n— ${collection} n°${hadith.numberInCollection}`;

    if (navigator.share) {
      await navigator.share({ title: 'Hadith authentique', text });
      return;
    }

    await navigator.clipboard.writeText(text);
  };

  if (variant === 'button') {
    return (
      <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-3 text-sm font-bold text-white">
        <Share2 size={18} />
        Partager
      </button>
    );
  }

  return (
    <button type="button" onClick={share} className="iconbtn h-9 w-9" title="Partager ce hadith" aria-label="Partager ce hadith">
      <Share2 size={14} />
    </button>
  );
}
