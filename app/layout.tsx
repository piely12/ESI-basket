import type { Metadata, Viewport } from "next";
import { headers } from 'next/headers'
import { after } from 'next/server'
import { deliverPendingAnnouncements } from '@/lib/push/announcements'
import Script from 'next/script'
import SplashScreen from '@/components/SplashScreen'
import PwaInstallPrompt from '@/components/PwaInstallPrompt'
import SiteSpeedInsights from '@/components/SiteSpeedInsights'
import { barlow, bebasNeue, jakartaSans, permanentMarker } from './fonts'
import "./globals.css";


export const metadata: Metadata = {
  title: "The Lions of ESI",
  description: "Plateforme de l'équipe ESI Basketball ",
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = { themeColor: 'oklch(0.3514 0.1269 16.8)' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  // Announcements waiting to be sent leave after this page is served (once).
  after(deliverPendingAnnouncements)
  return (
    <html lang="fr" className={`${barlow.variable} ${bebasNeue.variable} ${jakartaSans.variable} ${permanentMarker.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&display=swap" rel="stylesheet" />
        <Script id="lions-theme-session" strategy="beforeInteractive" nonce={nonce}>{`const root = document.documentElement;
          const applySavedTheme = () => {
            let saved = null;
            try { saved = localStorage.getItem('theme'); } catch {}
            root.classList.toggle('dark', saved === 'dark');
          };
          applySavedTheme();
          window.addEventListener('storage', (event) => { if (event.key === 'theme' || event.key === null) applySavedTheme(); });`}</Script>
        <Script id="lions-splash-session" strategy="beforeInteractive" nonce={nonce}>{`try { if (sessionStorage.getItem('lions-splash-seen') === '1') document.documentElement.dataset.splashSeen = 'true'; else document.documentElement.dataset.splashEnabled = 'true'; } catch { document.documentElement.dataset.splashEnabled = 'true'; }`}</Script>
        <noscript><style nonce={nonce}>{`.lions-splash{display:none!important}`}</style></noscript>
      </head>
      <body className="antialiased">
        {children}
        <PwaInstallPrompt />
        <SplashScreen />
        {process.env.VERCEL_ENV === 'production' && <SiteSpeedInsights />}
      </body>
    </html>
  );
}
