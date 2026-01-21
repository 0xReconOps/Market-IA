import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://digistore.com'),
  title: 'DigiStore - Premium Digital Products | Instant Download',
  description: 'Shop premium digital products including ebooks, logos, flyers, and 3D mannequins. Instant delivery and lifetime access. Transform your business today.',
  keywords: 'digital products, ebooks, logos, flyers, 3D mannequins, instant download, digital marketplace',
  authors: [{ name: 'DigiStore' }],
  openGraph: {
    title: 'DigiStore - Premium Digital Products',
    description: 'Shop premium digital products with instant delivery',
    type: 'website',
    locale: 'en_US',
    siteName: 'DigiStore',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DigiStore - Premium Digital Products',
    description: 'Shop premium digital products with instant delivery',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
