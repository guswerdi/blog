import './globals.css';
import { DM_Sans, Marcellus, Merriweather } from 'next/font/google';
import SEOHead from '@/app/components/SEOHead';
import Navbar from '@/app/components/Navbar';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marcellus',
  display: 'swap',
});

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap',
});

export const metadata = {
  title: 'BaliCurated - Luxury Travel Guides',
  description: 'Explore Bali with curated luxury stays, culture, and travel tips.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${marcellus.variable} ${merriweather.variable}`}>
      <head>
        <SEOHead title={metadata.title} description={metadata.description} />
      </head>
      <body className="bg-sand text-slate-800 font-sans antialiased selection:bg-terracotta selection:text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
