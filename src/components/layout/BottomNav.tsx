'use client';

import Link from 'next/link';
import { BookOpen, GraduationCap, Home, MessageSquare, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/', label: 'Accueil', icon: Home, match: (p: string) => p === '/' },
  { href: '/search', label: 'Rechercher', icon: Search, match: (p: string) => p.startsWith('/search') },
  { href: '/collections', label: 'Collections', icon: BookOpen, match: (p: string) => p.startsWith('/collections') },
  { href: '/comprendre-islam', label: 'Comprendre', icon: GraduationCap, match: (p: string) => p.startsWith('/comprendre-islam') },
  { href: '/forum', label: 'Forum', icon: MessageSquare, match: (p: string) => p.startsWith('/forum') },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 pb-safe lg:hidden" style={{ background: 'var(--card)', borderTop: '1px solid var(--hair)' }}>
      <div className="flex items-center justify-around px-1 pt-2 pb-1">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1"
              style={{ color: active ? 'var(--green)' : 'var(--muted)' }}
            >
              <Icon size={21} strokeWidth={active ? 2.2 : 1.7} />
              <span className="max-w-full truncate" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 10, fontWeight: active ? 700 : 600 }}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
