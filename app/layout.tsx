import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Social Content Management Platform - Local Foundation',
  description: 'Local-first social media content management platform foundation built with Next.js, Prisma, and PostgreSQL.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
