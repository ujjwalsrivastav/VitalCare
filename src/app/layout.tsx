import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aura Air — Urban Air Quality & Winter Smog Assistant',
  description: 'GenAI-powered platform helping families navigate severe winter smog with low-emission daily routines, indoor air quality hacks, and direct impact tracking.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-teal-500 selection:text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:bg-teal-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:font-bold"
        >
          Skip to main content
        </a>
        <div id="main-content" className="flex-1">{children}</div>
      </body>
    </html>
  );
}
