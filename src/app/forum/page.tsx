'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import {
  AlertCircle, Check, ChevronRight, Loader2,
  MessageSquare, MessageSquarePlus, Tag, X,
} from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import {
  getForumQuestions, createForumQuestion,
  type ForumQuestion, type SimilarQuestion,
} from '@/lib/api';

// ─── Formulaire nouvelle question ─────────────────────────────────────────────

function NewQuestionModal({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [result, setResult] = useState<null | {
    duplicate?: boolean;
    similar?: SimilarQuestion[];
    approved?: boolean;
    reason?: string;
    status?: string;
  }>(null);

  const mutation = useMutation({
    mutationFn: () =>
      createForumQuestion({ title, body, authorEmail: email, authorName: name || undefined }),
    onSuccess: (data) => {
      setResult(data.duplicate
        ? { duplicate: true, similar: data.similar }
        : { approved: data.question?.approved, reason: data.question?.reason, status: data.question?.status });
      if (!data.duplicate && data.question?.approved) {
        queryClient.invalidateQueries({ queryKey: ['forum-questions'] });
      }
    },
  });

  const canSubmit = title.length >= 10 && body.length >= 20 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-xl overflow-y-auto rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--hair)',
          maxHeight: '92vh',
        }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1"
          style={{ color: 'var(--muted)' }}
        >
          <X size={20} />
        </button>

        <h2 className="mb-5 font-display text-xl" style={{ color: 'var(--green)' }}>
          Poser une question
        </h2>

        {!result ? (
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Titre *
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Quel est le jugement sur la prière en voyage ?"
                className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2"
                style={{
                  background: 'var(--paper-2)',
                  border: '1px solid var(--hair)',
                  color: 'var(--ink)',
                } as React.CSSProperties}
                maxLength={200}
              />
              <div className="mt-1 text-right text-xs" style={{ color: 'var(--muted)' }}>{title.length}/200</div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Détail de la question *
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={5}
                placeholder="Expliquez votre question en détail..."
                className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 resize-none"
                style={{
                  background: 'var(--paper-2)',
                  border: '1px solid var(--hair)',
                  color: 'var(--ink)',
                } as React.CSSProperties}
                maxLength={3000}
              />
              <div className="mt-1 text-right text-xs" style={{ color: 'var(--muted)' }}>{body.length}/3000</div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  Email * (non publié)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none"
                  style={{
                    background: 'var(--paper-2)',
                    border: '1px solid var(--hair)',
                    color: 'var(--ink)',
                  } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  Pseudo (optionnel)
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Anonyme"
                  className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none"
                  style={{
                    background: 'var(--paper-2)',
                    border: '1px solid var(--hair)',
                    color: 'var(--ink)',
                  } as React.CSSProperties}
                  maxLength={60}
                />
              </div>
            </div>

            <button
              disabled={!canSubmit || mutation.isPending}
              onClick={() => mutation.mutate()}
              className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-opacity disabled:opacity-40"
              style={{ background: 'var(--green)', color: '#fff' }}
            >
              {mutation.isPending ? <Loader2 size={16} className="animate-spin" /> : <MessageSquarePlus size={16} />}
              {mutation.isPending ? 'Analyse en cours...' : 'Envoyer la question'}
            </button>

            {mutation.isError && (
              <p className="text-center text-sm" style={{ color: '#ef4444' }}>
                Une erreur est survenue. Veuillez réessayer.
              </p>
            )}
          </div>
        ) : result.duplicate ? (
          <div>
            <div
              className="mb-4 rounded-xl p-4"
              style={{ background: 'rgba(212,175,55,.1)', border: '1px solid rgba(212,175,55,.3)' }}
            >
              <p className="mb-3 font-semibold" style={{ color: 'var(--gold-deep)' }}>
                Une question similaire existe déjà
              </p>
              <p className="text-sm" style={{ color: 'var(--ink-2)' }}>
                Avant de poser votre question, consultez les questions similaires ci-dessous.
                Elles contiennent peut-être déjà la réponse que vous cherchez.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {result.similar?.map((q) => (
                <Link
                  key={q._id}
                  href={`/forum/${q._id}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:opacity-80"
                  style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}
                >
                  <span className="text-sm font-medium" style={{ color: 'var(--ink)' }}>{q.title}</span>
                  <ChevronRight size={16} style={{ color: 'var(--muted)' }} />
                </Link>
              ))}
            </div>
            <button
              onClick={() => setResult(null)}
              className="mt-4 w-full rounded-xl py-2.5 text-sm font-semibold"
              style={{ background: 'var(--paper-2)', color: 'var(--ink-2)', border: '1px solid var(--hair)' }}
            >
              Poser quand même ma question
            </button>
          </div>
        ) : result.approved ? (
          <div className="py-6 text-center">
            <div
              className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full"
              style={{ background: 'rgba(34,197,94,.12)' }}
            >
              <Check size={28} style={{ color: '#22c55e' }} />
            </div>
            <p className="text-lg font-bold" style={{ color: 'var(--ink)' }}>Question publiée</p>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-2)' }}>
              Votre question a été validée et est maintenant visible sur le forum.
            </p>
            <button
              onClick={onClose}
              className="mt-5 rounded-xl px-6 py-2.5 text-sm font-bold"
              style={{ background: 'var(--green)', color: '#fff' }}
            >
              Fermer
            </button>
          </div>
        ) : (
          <div className="py-6 text-center">
            <div
              className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full"
              style={{ background: 'rgba(239,68,68,.1)' }}
            >
              <AlertCircle size={28} style={{ color: '#ef4444' }} />
            </div>
            <p className="text-lg font-bold" style={{ color: 'var(--ink)' }}>Question non approuvée</p>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-2)' }}>
              {result.reason || 'La question ne respecte pas les règles du forum.'}
            </p>
            <button
              onClick={() => setResult(null)}
              className="mt-5 rounded-xl px-6 py-2.5 text-sm font-semibold"
              style={{ background: 'var(--paper-2)', color: 'var(--ink-2)', border: '1px solid var(--hair)' }}
            >
              Modifier ma question
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Carte question ────────────────────────────────────────────────────────────

function QuestionCard({ q }: { q: ForumQuestion }) {
  const date = new Date(q.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <Link
      href={`/forum/${q._id}`}
      className="group flex flex-col gap-3 rounded-2xl p-4 sm:p-5 transition-shadow hover:shadow-md"
      style={{ background: 'var(--card)', border: '1px solid var(--hair)' }}
    >
      <h3
        className="font-display text-base leading-snug group-hover:underline decoration-[var(--gold)]"
        style={{ color: 'var(--ink)' }}
      >
        {q.title}
      </h3>
      <p className="line-clamp-2 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        {q.body}
      </p>

      <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
        <span className="font-semibold">{q.authorName}</span>
        <span>·</span>
        <span>{date}</span>
        {q.topics.length > 0 && (
          <>
            <span>·</span>
            {q.topics.map((t) => (
              <span
                key={t}
                className="flex items-center gap-1 rounded-full px-2 py-0.5"
                style={{ background: 'var(--green-tint)', color: 'var(--green)' }}
              >
                <Tag size={10} />
                {t}
              </span>
            ))}
          </>
        )}
        <span className="sm:ml-auto flex items-center gap-1">
          <MessageSquare size={12} /> {q.answersCount}
        </span>
      </div>
    </Link>
  );
}

// ─── Page principale ───────────────────────────────────────────────────────────

const TOPICS = [
  'Prière', 'Jeûne', 'Zakat', 'Hajj', 'Foi', 'Famille',
  'Halal/Haram', 'Invocation', 'Comportement', 'Coran', 'Commerce', 'Funérailles',
];

export default function ForumPage() {
  const [showModal, setShowModal] = useState(false);
  const [topic, setTopic] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['forum-questions', topic],
    queryFn: () => getForumQuestions({ limit: 30, topic: topic || undefined }),
  });

  return (
    <div className="min-h-screen pb-24 lg:pb-0" style={{ background: 'var(--paper)' }}>
      <TopNav active="Forum" />

      {showModal && <NewQuestionModal onClose={() => setShowModal(false)} />}

      <main className="mx-auto max-w-3xl px-4 pb-4 pt-2 sm:pt-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl" style={{ color: 'var(--green)' }}>Forum islamique</h1>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
              Posez vos questions sur le Coran, la Sunnah et le Fiqh.
              Les réponses sont vérifiées selon les sources authentiques.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex shrink-0 items-center gap-2 self-start rounded-xl px-4 py-2.5 text-sm font-bold shadow-md transition-opacity hover:opacity-90"
            style={{ background: 'var(--green)', color: '#fff' }}
          >
            <MessageSquarePlus size={16} />
            <span className="hidden sm:inline">Poser une question</span>
            <span className="sm:hidden">Nouvelle question</span>
          </button>
        </div>

        {/* Filtres par thème — horizontal scroll sur mobile */}
        <div className="mb-5 -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-2 pb-1" style={{ minWidth: 'max-content' }}>
            <button
              onClick={() => setTopic('')}
              className="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
              style={{
                background: !topic ? 'var(--green)' : 'var(--card)',
                color: !topic ? '#fff' : 'var(--ink-2)',
                border: '1px solid var(--hair)',
              }}
            >
              Tous
            </button>
            {TOPICS.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t === topic ? '' : t)}
                className="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
                style={{
                  background: t === topic ? 'var(--green)' : 'var(--card)',
                  color: t === topic ? '#fff' : 'var(--ink-2)',
                  border: '1px solid var(--hair)',
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Liste */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={28} className="animate-spin" style={{ color: 'var(--green)' }} />
          </div>
        ) : !data?.data.length ? (
          <div className="py-20 text-center" style={{ color: 'var(--muted)' }}>
            <MessageSquare size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-sm">Aucune question pour l'instant. Soyez le premier à poser une question.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:gap-4">
            {data.data.map((q) => (
              <QuestionCard key={q._id} q={q} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
