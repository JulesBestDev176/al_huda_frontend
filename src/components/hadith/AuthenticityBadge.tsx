'use client';

import type { AuthenticityGrade } from '@/lib/api';

interface Props {
  grade: AuthenticityGrade;
  withFr?: boolean;
}

const BADGE_CLASS: Record<string, string> = {
  sahih: 'sahih',
  sahih_hasan: 'sahih',
  hasan: 'hasan',
  daif: 'daif',
  mawdu: 'daif',
  unknown: 'unknown',
};

const BADGE_LABEL: Record<string, string> = {
  sahih: 'Sahih',
  sahih_hasan: 'Sahih Hasan',
  hasan: 'Hasan',
  daif: "Da'if",
  mawdu: 'Mawdu',
  unknown: 'Non classé',
};

const BADGE_FR: Record<string, string> = {
  sahih: 'Authentique',
  sahih_hasan: 'Authentique',
  hasan: 'Bon',
  daif: 'Faible',
  mawdu: 'Inventé',
  unknown: '',
};

export function AuthenticityBadge({ grade, withFr = false }: Props) {
  const cls = BADGE_CLASS[grade] || 'unknown';
  const label = BADGE_LABEL[grade] || 'Non classé';
  const fr = BADGE_FR[grade] || '';

  return (
    <span className={`badge ${cls}`}>
      <span className="dot" />
      {label}
      {withFr && fr ? ` · ${fr}` : ''}
    </span>
  );
}
