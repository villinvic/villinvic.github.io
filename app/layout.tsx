import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Victor Villin — Machine Learning Researcher',
  description: 'Personal website of Victor Villin, a machine learning researcher working on reinforcement learning, reward inference, and multi-agent systems.',
  metadataBase: new URL('https://villinvic.github.io'),
  alternates: { canonical: '/' },
  authors: [{ name: 'Victor Villin', url: 'https://villinvic.github.io' }],
  keywords: [
    'Victor Villin',
    'reinforcement learning',
    'inverse reinforcement learning',
    'reward inference',
    'multi-agent systems',
    'ad hoc teamwork',
    'environment design',
    'SeedSmash',
    'Minecraft speedrun AI',
  ],
  openGraph: {
    title: 'Victor Villin — Machine Learning Researcher',
    description: 'Reinforcement learning, reward inference, and multi-agent systems.',
    type: 'website',
    url: 'https://villinvic.github.io',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Victor Villin — reinforcement learning, reward inference, and multi-agent systems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Victor Villin — Machine Learning Researcher',
    description: 'Reinforcement learning, reward inference, and multi-agent systems.',
    images: ['/og.png'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Victor Villin',
  url: 'https://villinvic.github.io',
  image: 'https://villinvic.github.io/victor-villin.jpg',
  jobTitle: 'Machine Learning Researcher',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Neuchâtel' },
  knowsAbout: [
    'Reinforcement learning',
    'Inverse reinforcement learning',
    'Reward inference',
    'Multi-agent systems',
    'Ad hoc teamwork',
  ],
  sameAs: [
    'https://scholar.google.com/citations?user=A1g8314AAAAJ',
    'https://github.com/villinvic',
    'https://www.linkedin.com/in/victor-villin/',
    'https://seedsmash.ai',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />{children}</body></html>;
}
