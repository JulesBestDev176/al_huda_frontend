import Link from 'next/link';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

interface Props {
  active?: 'Accueil' | 'Collections' | 'Comprendre' | 'Forum' | 'À propos';
  onGreen?: boolean;
}

const LINKS: { label: Props['active']; href: string }[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'Comprendre', href: '/comprendre-islam' },
  // { label: 'Savants', href: '/scholars' }, // désactivé temporairement
  { label: 'Forum', href: '/forum' },
  { label: 'À propos', href: '/about' },
];

export function TopNav({ active = 'Accueil', onGreen = false }: Props) {
  const textColor = onGreen ? 'rgba(255,255,255,.82)' : 'var(--ink-2)';
  const activeColor = onGreen ? '#fff' : 'var(--green)';

  return (
    <header className="relative z-10 flex items-center justify-between gap-4 px-4 py-4 sm:px-5 md:px-8 lg:px-14 lg:py-5">
      {/* Brand mark */}
      <Link href="/" className="flex items-center gap-[11px]">
        <div
          className="grid place-items-center shrink-0"
          style={{
            width: 44, height: 44, borderRadius: 13,
            background: onGreen ? 'rgba(212,175,55,.16)' : 'var(--brand)',
            border: onGreen ? '1px solid rgba(212,175,55,.4)' : 'none',
            boxShadow: onGreen ? 'none' : 'var(--shadow-md)',
          }}
        >
          <span className="font-arabic" style={{ fontSize: 26, color: onGreen ? 'var(--gold-soft)' : '#fff', lineHeight: 1 }}>هُدى</span>
        </div>
        <div style={{ lineHeight: 1 }}>
          <div className="font-display" style={{ fontSize: 24, color: onGreen ? '#fff' : 'var(--green)', letterSpacing: '.015em' }}>
            Al-Huda
          </div>
          <div style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 10.5,
            letterSpacing: '.18em', textTransform: 'uppercase',
            color: onGreen ? 'rgba(255,255,255,.6)' : 'var(--gold-deep)', marginTop: 3,
          }}>
            La Guidance
          </div>
        </div>
      </Link>

      {/* Desktop nav links */}
      <nav className="hidden items-center gap-5 xl:gap-9 lg:flex">
        {LINKS.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            style={{
              fontSize: 14,
              fontWeight: label === active ? 700 : 500,
              color: label === active ? activeColor : textColor,
              borderBottom: `2px solid ${label === active ? 'var(--gold)' : 'transparent'}`,
              paddingBottom: 4,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              textDecoration: 'none',
            }}
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span
          className="hidden text-sm font-bold sm:block"
          style={{ color: textColor, letterSpacing: '.06em' }}
        >
          FR
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
