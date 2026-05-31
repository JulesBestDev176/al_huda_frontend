import Link from 'next/link';
import { BookOpen, CheckCircle2, Database, Info, Mail, MessageCircle, Search, ShieldCheck } from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';

const pillars = [
  {
    icon: Search,
    title: 'Recherche hybride',
    text: 'La plateforme combine recherche sémantique, recherche plein texte et classement par authenticité.',
  },
  {
    icon: ShieldCheck,
    title: 'Authenticité visible',
    text: "Les grades Sahih, Hasan et Da'if restent au premier plan pour guider la lecture.",
  },
  {
    icon: Database,
    title: 'Sources structurées',
    text: 'Les hadiths sont normalisés avec collection, narrateur, thèmes, référence et source.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 lg:pb-0">
      {/* Header green — identique aux autres pages */}
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen active="À propos" />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-2 text-center">
          <Info size={34} className="mx-auto mb-4" style={{ color: 'var(--gold-soft)' }} />
          <h1 className="font-extrabold text-white" style={{ fontSize: 'clamp(26px, 4vw, 44px)' }}>
            À propos de la plateforme
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,.75)' }}>
            Rendre les hadiths authentiques accessibles aux francophones du Sénégal.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
        <span className="eyebrow">Mission</span>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-2)]">
          Hadith Sénégal aide l'utilisateur à poser une question simple, en français ou avec des mots du quotidien, puis à retrouver des textes pertinents avec leur degré d'authenticité.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article key={title} className="hcard p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--green-tint)] text-[var(--green)]">
                <Icon size={21} />
              </span>
              <h2 className="mt-5 text-lg font-extrabold text-[var(--ink)]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{text}</p>
            </article>
          ))}
        </div>

        <div className="hcard mt-10 p-6 md:p-8">
          <div className="mb-5 flex items-center gap-3 text-[var(--sahih)]">
            <CheckCircle2 size={24} />
            <h2 className="text-xl font-extrabold">Priorité du projet</h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-2)]">
            Le coeur de la plateforme est la recherche intelligente : comprendre l'intention de l'utilisateur, retrouver les textes les plus proches, puis remonter les hadiths les plus authentiques avant les résultats faibles.
          </p>
        </div>

        <div className="hcard mt-6 p-6 md:p-8">
          <div className="mb-4 flex items-center gap-3 text-[var(--gold-deep)]">
            <BookOpen size={22} />
            <span className="eyebrow">Comprendre</span>
          </div>
          <h2 className="text-xl font-extrabold text-[var(--ink)]">L'Islam, la Sunnah et les générations de référence</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
            Une page en chapitres pour apprendre les bases de la religion, la place du Prophète ﷺ, des Sahaba, des Tabi'in et des grands imams.
          </p>
          <Link href="/comprendre-islam" className="mt-5 inline-flex rounded-xl bg-[var(--green)] px-5 py-3 text-sm font-bold text-white">
            Lire la page
          </Link>
        </div>

        <div className="hcard mt-6 p-6 md:p-8">
          <span className="eyebrow">Contact</span>
          <h2 className="mt-3 text-xl font-extrabold text-[var(--ink)]">Joindre Souleymane Fall</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://wa.me/221777151061"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--green)] px-4 py-3 text-sm font-bold text-white"
            >
              <MessageCircle size={17} />
              WhatsApp : +221 77 715 10 61
            </a>
            <a
              href="mailto:souleymanefallpro@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--hair)] bg-[var(--card)] px-4 py-3 text-sm font-bold text-[var(--green)]"
            >
              <Mail size={17} />
              souleymanefallpro@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
