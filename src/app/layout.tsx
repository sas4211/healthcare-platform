import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RadiantBackground from '@/components/RadiantBackground';
import PageTransition from '@/components/PageTransition';
import AiChatbot from '@/components/AiChatbot';
import WhatsAppWidget from '@/components/WhatsAppWidget';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AMBNIS | Premium Telemedicine & Metabolic Care',
  description: 'Redefining medical care online. Dedicated state-licensed doctors, FDA-registered custom GLP-1 compounds, secure HIPAA communications, and express refrigerated home delivery.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col relative bg-[#030207] text-[#f8fafc] antialiased">
        {/* Radiant Interactive Background */}
        <RadiantBackground />

        {/* Floating Global Widgets */}
        <WhatsAppWidget />
        <AiChatbot />

        {/* Global sticky navigation header */}
        <Navbar />

        {/* Dynamic page transition content */}
        <main className="flex-grow flex flex-col relative z-10 w-full">
          <PageTransition>{children}</PageTransition>
        </main>

        {/* Obsidian compliance footer */}
        <Footer />
      </body>
    </html>
  );
}