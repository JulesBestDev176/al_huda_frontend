import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';
import { BottomNav } from '@/components/layout/BottomNav';

export const metadata: Metadata = {
  title: {
    default: 'Sunna Sénégal — Hadiths authentiques en français',
    template: '%s | Sunna Sénégal',
  },
  description:
    'Découvrez les hadiths authentiques du Prophète Muhammad ﷺ en français et en arabe. Recherche intelligente classée par authenticité (Sahih, Hasan, Da\'if).',
  keywords: ['hadith', 'sunna', 'islam', 'bukhari', 'muslim', 'sénégal', 'français', 'arabe'],
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#14532d',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
