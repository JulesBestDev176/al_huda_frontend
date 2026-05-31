'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import {
  AlertCircle, ArrowLeft, Check, Loader2, MessageSquare,
  MessageSquarePlus, Tag,
} from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';
import { getForumQuestion, createForumAnswer } from '@/lib/api';

// ─── Formulaire réponse ────────────────────────────────────────────────────────

function AnswerForm({ questionId }: { questionId: string }) {
  const queryClient = useQueryClient();
  const [body, setBody] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [result, setResult] = useState<null | { approved: boolean; reason: string; flags: string[] }>(null);

  const mutation = useMutation({
    mutationFn: () =>
      createForumAnswer({ questionId, body, authorEmail: email, authorName: name || undefined }),
    onSuccess: (data) => {
      setResult({ approved: data.approved, reason: data.reason, flags: data.flags });
      if (data.approved) {
        queryClient.invalidateQueries({ queryKey: ['forum-question', questionId] });
        setBody('');
        setEmail('');
        setName('');
      }
    },
  });

  const hasBody = body.trim().length > 0;
  const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit = hasBody && hasValidEmail;

  if (result) {
    return (
      <div
        className="rounded-2xl p-5"
        style={{
          background: result.approved ? 'rgba(34,197,94,.06)' : 'rgba(239,68,68,.06)',
          border: `1px solid ${result.approved ? 'rgba(34,197,94,.25)' : 'rgba(239,68,68,.25)'}`,
        }}
      >
        <div className="mb-2 flex items-center gap-3">
          {result.approved
            ? <Check size={20} style={{ color: '#22c55e' }} />
            : <AlertCircle size={20} style={{ color: '#ef4444' }} />}
          <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>
            {result.approved ? 'Réponse publiée avec succès' : 'Réponse non approuvée'}
          </p>
        </div>
        <p className="text-sm" style={{ color: 'var(--ink-2)' }}>{result.reason}</p>
        {!result.approved && result.flags.length > 0 && (
          <ul className="mt-2 list-disc list-inside text-xs" style={{ color: '#ef4444' }}>
            {result.flags.map((f) => <li key={f}>{f}</li>)}
          </ul>
        )}
        {!result.approved && (
          <button
            onClick={() => setResult(null)}
            className="mt-3 text-xs underline"
            style={{ color: 'var(--muted)' }}
          >
            Modifier ma réponse
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{ background: 'var(--card)', border: '1px solid var(--hair)' }}
    >
      <h3 className="mb-4 flex items-center gap-2 font-display text-base" style={{ color: 'var(--green)' }}>
        <MessageSquarePlus size={18} />
        Apporter une réponse
      </h3>

      <div className="flex flex-col gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            Votre réponse ou question *
          </label>
          <p className="mb-2 text-xs" style={{ color: 'var(--muted)' }}>
            Vous pouvez répondre, demander une précision ou poser une question liée au sujet.
          </p>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={6}
            placeholder="Votre réponse ou votre question liée au sujet..."
            className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none resize-none"
            style={{
              background: 'var(--paper-2)',
              border: '1px solid var(--hair)',
              color: 'var(--ink)',
            } as React.CSSProperties}
            maxLength={5000}
          />
          <div className="mt-1 text-right text-xs" style={{ color: 'var(--muted)' }}>{body.length}/5000</div>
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

        {!canSubmit && (
          <p className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
            {hasBody ? 'Ajoutez un email valide pour envoyer.' : 'Écrivez votre message pour envoyer.'}
          </p>
        )}

        <button
          disabled={!canSubmit || mutation.isPending}
          onClick={() => mutation.mutate()}
          className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-opacity disabled:opacity-40"
          style={{ background: 'var(--green)', color: '#fff' }}
        >
          {mutation.isPending ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
          {mutation.isPending ? 'Analyse en cours...' : 'Envoyer'}
        </button>

        {mutation.isError && (
          <p className="text-center text-sm" style={{ color: '#ef4444' }}>
            Une erreur est survenue. Veuillez réessayer.
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Page détail ───────────────────────────────────────────────────────────────

export default function ForumQuestionPage() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['forum-question', id],
    queryFn: () => getForumQuestion(id),
    enabled: !!id,
  });

  const question = data?.question;
  const answers = data?.answers ?? [];

  return (
    <div className="min-h-screen pb-24 lg:pb-16" style={{ background: 'var(--paper)' }}>
      <TopNav active="Forum" />

      <main className="mx-auto max-w-3xl px-4 pb-4 pt-2 sm:pt-4">
        <Link
          href="/forum"
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold"
          style={{ color: 'var(--muted)' }}
        >
          <ArrowLeft size={15} />
          Retour au forum
        </Link>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={28} className="animate-spin" style={{ color: 'var(--green)' }} />
          </div>
        ) : isError || !question ? (
          <div className="py-20 text-center" style={{ color: 'var(--muted)' }}>
            <AlertCircle size={40} className="mx-auto mb-3 opacity-40" />
            <p>Question introuvable.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5 sm:gap-6">
            {/* Question */}
            <div
              className="rounded-2xl p-4 sm:p-6"
              style={{ background: 'var(--card)', border: '1px solid var(--hair)' }}
            >
              <h1 className="font-display text-lg sm:text-xl leading-snug" style={{ color: 'var(--green)' }}>
                {question.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--ink)' }}>
                {question.body}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                <span className="font-semibold">{question.authorName}</span>
                <span>·</span>
                <span>
                  {new Date(question.createdAt).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'long', year: 'numeric',
                  })}
                </span>
                {question.topics.length > 0 && (
                  <>
                    <span>·</span>
                    {question.topics.map((t) => (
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
              </div>
            </div>

            {/* Réponses */}
            {answers.length > 0 && (
              <div>
                <h2
                  className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--muted)' }}
                >
                  <MessageSquare size={14} />
                  {answers.length} réponse{answers.length > 1 ? 's' : ''}
                </h2>
                <div className="flex flex-col gap-3">
                  {answers.map((answer, i) => (
                    <div
                      key={answer._id}
                      className="rounded-2xl p-4 sm:p-5"
                      style={{ background: 'var(--card)', border: '1px solid var(--hair)' }}
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <span
                          className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold shrink-0"
                          style={{ background: 'var(--brand)', color: '#fff' }}
                        >
                          {i + 1}
                        </span>
                        <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                          {answer.authorName}
                        </span>
                        <span className="sm:ml-auto text-xs" style={{ color: 'var(--muted)' }}>
                          {new Date(answer.createdAt).toLocaleDateString('fr-FR', {
                            day: 'numeric', month: 'long', year: 'numeric',
                          })}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--ink)' }}>
                        {answer.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formulaire */}
            <AnswerForm questionId={id} />
          </div>
        )}
      </main>
    </div>
  );
}
