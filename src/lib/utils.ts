import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { AuthenticityGrade } from './api';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const GRADE_CONFIG: Record<
  AuthenticityGrade,
  { label: string; labelAr: string; color: string; bg: string; border: string; score: number }
> = {
  sahih: {
    label: 'Authentique',
    labelAr: 'صحيح',
    color: 'text-emerald-800',
    bg: 'bg-emerald-100',
    border: 'border-emerald-300',
    score: 1.0,
  },
  sahih_hasan: {
    label: 'Authentique/Bon',
    labelAr: 'صحيح حسن',
    color: 'text-teal-800',
    bg: 'bg-teal-100',
    border: 'border-teal-300',
    score: 0.95,
  },
  hasan: {
    label: 'Bon',
    labelAr: 'حسن',
    color: 'text-amber-800',
    bg: 'bg-amber-100',
    border: 'border-amber-300',
    score: 0.85,
  },
  daif: {
    label: 'Faible',
    labelAr: 'ضعيف',
    color: 'text-orange-800',
    bg: 'bg-orange-100',
    border: 'border-orange-300',
    score: 0.4,
  },
  mawdu: {
    label: 'Inventé',
    labelAr: 'موضوع',
    color: 'text-red-800',
    bg: 'bg-red-100',
    border: 'border-red-300',
    score: 0.0,
  },
  unknown: {
    label: 'Non précisé',
    labelAr: '',
    color: 'text-gray-700',
    bg: 'bg-gray-100',
    border: 'border-gray-300',
    score: 0.6,
  },
};

export const COLLECTION_NAMES: Record<string, string> = {
  bukhari: 'Sahih Al-Bukhari',
  muslim: 'Sahih Muslim',
  tirmidhi: "Jami' at-Tirmidhi",
  ibnmajah: 'Sunan Ibn Majah',
  nasai: "Sunan an-Nasa'i",
  abudaoud: 'Sunan Abi Daoud',
  riyad: 'Riyad as-Salihine',
  nawawi40: '40 Hadiths Nawawi',
  qoudousi40: '40 Hadiths Qoudoussi',
};

export function truncate(text: string, maxLength = 200): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s\S*$/, '') + '…';
}

export function cleanNarratorName(value?: string | null): string | null {
  if (!value) return null;

  let name = value.replace(/\s+/g, ' ').trim();
  name = name.replace(/^(?:Rapporté par|D['’]après)\s+/i, '').trim();

  const colonIndex = name.indexOf(':');
  if (colonIndex > 0) {
    name = name.slice(0, colonIndex).trim();
  }

  if (
    name.length < 3 ||
    name.length > 70 ||
    /[.!?]/.test(name) ||
    /\b(la première|personne|alors que|nous avons|prophète|hadith)\b/i.test(name)
  ) {
    return null;
  }

  return name;
}

export function narratorHref(name: string): string | null {
  const cleanName = cleanNarratorName(name);
  return cleanName ? `/narrators/${encodeURIComponent(cleanName)}` : null;
}

export function reporterFromReference(reference?: string): string | null {
  if (!reference) return null;
  const match = reference.match(/Rapporté par\s+([^()،,]+?)(?:\s+dans|\s+n°|$)/i);
  return match?.[1]?.trim() || null;
}
