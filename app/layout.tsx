import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '../components/Providers';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageTransition } from '../components/PageTransition';
import { CursorHalo } from '../components/CursorHalo';
import { EasterEgg } from '../components/EasterEgg';
import { inter } from './fonts';

export const metadata: Metadata = {
  title: 'Porsche | Flagship Digital Experience',
  description: 'An ultra-premium cinematic Porsche multi-page experience.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-carbon text-white antialiased`}>
        <Providers>
          <CursorHalo />
          <EasterEgg />
          <Nav />
          <PageTransition>
            <div className="pt-24">{children}</div>
          </PageTransition>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
