import './globals.css';
import type { Metadata } from 'next';
import { Barlow, Bebas_Neue } from 'next/font/google';
import { Providers } from './components/Providers';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

const display = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display'
});

const body = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'Porsche | Flagship Digital Experience',
  description: 'Ultra premium cinematic multi-page Porsche experience.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <div className="noise relative min-h-screen">
            <Navigation />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
