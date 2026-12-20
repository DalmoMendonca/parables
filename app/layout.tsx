import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://parables.dalmo.ai'),
  title: {default: "Parables of Jesus | Gospel Texts & Integral Christianity", template: '%s | Parables'},
  description: "Explore the parables of Jesus, compare Gospel references, and read interpretive perspectives informed by Integral Christianity.",
  alternates: {canonical: '/'},
  openGraph: {type: 'website', url: '/', siteName: 'Parables', title: "Parables of Jesus | Gospel Texts & Integral Christianity", description: "Explore the parables of Jesus, compare Gospel references, and read interpretive perspectives informed by Integral Christianity."},
  twitter: {card: 'summary', title: "Parables of Jesus | Gospel Texts & Integral Christianity", description: "Explore the parables of Jesus, compare Gospel references, and read interpretive perspectives informed by Integral Christianity."},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
          {children}
        </div>
      </body>
    </html>
  );
}