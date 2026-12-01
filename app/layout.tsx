import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/providers/AuthProvider';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const safeBaseUrl =
  process.env.APP_URL && process.env.APP_URL.startsWith('http')
    ? process.env.APP_URL
    : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(safeBaseUrl),
  title: 'AQUA STUDIO 2.0 — From Design to Digital Business',
  description:
    'AQUA STUDIO is a digital design and web development studio crafting landing pages, business websites, e-commerce storefronts, and scalable web platforms.',
  icons: {
    icon: '/assets/aistudio/Minimalist_Aqua_Studio_Wave_Logo_336c0cdd.png',
    apple: '/assets/aistudio/Minimalist_Aqua_Studio_Wave_Logo_336c0cdd.png',
  },
  openGraph: {
    title: 'AQUA STUDIO 2.0 — From Design to Digital Business',
    description:
      'Digital design and web development studio serving startups, entrepreneurs, and growing companies worldwide.',
    type: 'website',
    images: ['/assets/aistudio/Minimalist_Aqua_Studio_Wave_Logo_336c0cdd.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AQUA STUDIO 2.0 — From Design to Digital Business',
    description:
      'Digital design and web development studio serving startups, entrepreneurs, and growing companies worldwide.',
    images: ['/assets/aistudio/Minimalist_Aqua_Studio_Wave_Logo_336c0cdd.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#0B192C] antialiased selection:bg-[#E0F7FA] selection:text-[#0B192C]" suppressHydrationWarning>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
