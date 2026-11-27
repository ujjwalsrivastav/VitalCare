import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VitalCare AI — Elderly Care & Medication Management Platform',
  description: 'Smart, interconnected healthcare management platform powered by Gemini AI for elderly individuals, caretakers, and family members.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen glass-bg text-slate-900 antialiased selection:bg-brand-500 selection:text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:bg-brand-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:font-bold"
        >
          Skip to main content
        </a>
        <div className="flex-1">{children}</div>
        <footer className="py-4 text-center text-xs text-slate-500 backdrop-blur-sm bg-white/30 border-t border-white/40">
          © 2026 VitalCare. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
