import type { Metadata } from 'next';
import './globals.css';
import TrustHeader from '@/components/TrustHeader';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Apar System | Enterprise Laptop & Desktop Sales, Chip-Level Repair & AMC',
  description: 'Official sales of corporate business laptops, high-performance custom workstations, certified refurbished notebooks, and master-level BGA chip repair services backed by a written warranty.',
  keywords: [
    'laptop repair',
    'desktop repair',
    'chip level motherboard repair',
    'refurbished laptops',
    'corporate AMC',
    'custom PC builder',
    'Dell HP Lenovo service center',
    'Apar System'
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#fdf6f2] text-stone-900 font-sans" suppressHydrationWarning>
        <TrustHeader />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
