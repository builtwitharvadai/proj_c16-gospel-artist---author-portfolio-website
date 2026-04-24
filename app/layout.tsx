import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gospel Artist & Author Portfolio',
  description:
    'Discover uplifting gospel music, inspiring books, and upcoming events from a dedicated gospel artist and author.',
  keywords: [
    'gospel music',
    'gospel artist',
    'christian author',
    'gospel songs',
    'christian books',
  ],
  authors: [{ name: 'Gospel Artist Portfolio' }],
  creator: 'Gospel Artist Portfolio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.example.com',
    title: 'Gospel Artist & Author Portfolio',
    description:
      'Discover uplifting gospel music, inspiring books, and upcoming events.',
    siteName: 'Gospel Artist Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gospel Artist & Author Portfolio',
    description:
      'Discover uplifting gospel music, inspiring books, and upcoming events.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
