'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Check, Filter, X } from 'lucide-react';
import { getNarrators } from '@/lib/api';

const GRADES = [
  { label: 'Sahih', sub: 'Authentique', value: 'sahih', color: 'var(--sahih)' },
  { label: 'Hasan', sub: 'Bon', value: 'hasan', color: 'var(--hasan)' },
  { label: "Da'if", sub: 'Faible', value: 'daif', color: 'var(--daif)' },
  { label: 'Mawdou', sub: 'Inventé / Fabriqué', value: 'mawdu', color: '#9b2226' },
];

interface Props {
  grade: string;
  onGradeChange: (grade: string) => void;
  narrator: string;
  onNarratorChange: (narrator: string) => void;
}

export function SearchFilters({ grade, onGradeChange, narrator, onNarratorChange }: Props) {
  const toggle = (value: string) => onGradeChange(grade === value ? '' : value);
  const [narratorInput, setNarratorInput] = useState(narrator);

  const { data } = useQuery({
    queryKey: ['narrators-list'],
    queryFn: () => getNarrators({ limit: 200 }),
    staleTime: 60_000,
  });

  const narratorOptions = data?.data ?? [];

  const handleNarratorSubmit = (value: string) => {
    setNarratorInput(value);
    onNarratorChange(value.trim());
  };

  return (
    <div className="hcard p-5">
      <div className="mb-5 flex items-center gap-2">
        <Filter size={18} style={{ color: 'var(--green)' }} />
        <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--ink)' }}>Filtres</span>
      </div>

      {/* Authenticité */}
      <span className="eyebrow">Authenticité</span>
      <div className="mt-2">
        {GRADES.map((f) => {
          const checked = grade === f.value || grade === '';
          return (
            <label key={f.value} className="filter-row" onClick={() => toggle(f.value)}>
              <span
                className="filter-box"
                style={checked ? { background: f.color, borderColor: f.color } : {}}
              >
                {checked && <Check size={14} strokeWidth={2.5} />}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold" style={{ color: 'var(--ink)' }}>{f.label}</span>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>{f.sub}</span>
              </span>
            </label>
          );
        })}
      </div>

      <div className="divider my-4"><span className="line" /></div>

      {/* Rapporteur */}
      <span className="eyebrow">Par Rapporteur</span>
      <div className="mt-2 relative">
        <input
          list="narrators-datalist"
          type="text"
          placeholder="ex : Abou Houreira"
          value={narratorInput}
          onChange={(e) => setNarratorInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleNarratorSubmit(narratorInput); }}
          onBlur={() => handleNarratorSubmit(narratorInput)}
          className="w-full rounded-xl border py-2.5 pl-3 pr-8 text-sm font-semibold outline-none transition-colors focus:border-[var(--green)]"
          style={{ background: 'var(--paper-2)', borderColor: narrator ? 'var(--green)' : 'var(--hair)', color: 'var(--ink)' }}
        />
        {narratorInput && (
          <button
            type="button"
            onClick={() => { setNarratorInput(''); onNarratorChange(''); }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--muted)' }}
          >
            <X size={14} />
          </button>
        )}
        <datalist id="narrators-datalist">
          {narratorOptions.map((n) => (
            <option key={n._id} value={n._id} />
          ))}
        </datalist>
      </div>
      {narrator && (
        <p className="mt-1.5 text-xs font-semibold" style={{ color: 'var(--green)' }}>
          Filtré : {narrator}
        </p>
      )}

      <div className="divider my-4"><span className="line" /></div>

      <button
        className="w-full rounded-xl py-3 text-sm font-bold text-white transition-colors hover:opacity-90"
        style={{ background: 'var(--brand)' }}
        type="button"
        onClick={() => { onGradeChange(''); setNarratorInput(''); onNarratorChange(''); }}
      >
        Réinitialiser
      </button>
    </div>
  );
}
