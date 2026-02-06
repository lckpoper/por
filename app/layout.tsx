import "./globals.css";
import { ReactNode } from "react";
import { Inter, Cinzel } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { PageTransition } from "../components/PageTransition";
import { SmoothScroll } from "../components/SmoothScroll";
import { IntroLoader } from "../components/IntroLoader";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  title: "Porsche Flagship Experience",
  description: "Ultra premium Porsche digital flagship experience"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cinzel.variable} smooth-transition`}
      >
        <ThemeProvider>
          <SmoothScroll>
            <IntroLoader />
            <Navigation />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
