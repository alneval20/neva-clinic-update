import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { LanguageProvider } from '@/context/LanguageContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: {
    default: 'Neva Aesthetic Clinic | Zamansız Güzellik ve Estetik Çözümleri',
    template: '%s | Neva Aesthetic Clinic'
  },
  description: 'İstanbul Nişantaşı\'nda saç ekimi, botoks, dolgu, ozon terapi ve medikal estetik çözümleri. Uzman doktorlarımızla Beverly Hills standartlarında hizmet.',
  keywords: ['saç ekimi', 'botoks', 'dolgu', 'ozon terapi', 'medikal estetik', 'nişantaşı estetik', 'istanbul estetik klinik', 'cilt gençleştirme', 'lazer epilasyon'],
  authors: [{ name: 'Neva Aesthetic Clinic' }],
  creator: 'Neva Aesthetic Clinic',
  publisher: 'Neva Aesthetic Clinic',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/tr',
      'en-US': '/en',
    },
  },
  openGraph: {
    title: 'Neva Aesthetic Clinic | Zamansız Güzellik',
    description: 'İstanbul Nişantaşı\'nda uzman dokunuşlarla kendinizi yenileyin. Saç ekimi, botoks ve medikal estetik.',
    url: 'https://ais-pre-wnbkfbnmafvrrnhusavzo6-124862859923.europe-west3.run.app',
    siteName: 'Neva Aesthetic Clinic',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Neva Aesthetic Clinic',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neva Aesthetic Clinic | Zamansız Güzellik',
    description: 'İstanbul Nişantaşı\'nda uzman dokunuşlarla kendinizi yenileyin.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="font-sans bg-zinc-50 text-zinc-900 selection:bg-rose-100 selection:text-rose-900">
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
