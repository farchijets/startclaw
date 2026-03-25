import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'StartClaw - One-Click OpenClaw Hosting',
  description:
    'Launch your AI agent in 60 seconds. Deploy, scale, and manage OpenClaw automations with one click. Multi-channel integration with WhatsApp, Telegram, Discord, and Slack.',
  keywords: [
    'AI automation',
    'OpenClaw',
    'hosting',
    'no-code',
    'workflow automation',
    'WhatsApp bot',
    'Telegram bot',
    'Discord bot',
    'Slack bot',
  ],
  authors: [{ name: 'StartClaw' }],
  creator: 'StartClaw',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://startclaw.com',
    siteName: 'StartClaw',
    title: 'StartClaw - One-Click OpenClaw Hosting',
    description:
      'Launch your AI agent in 60 seconds. Deploy, scale, and manage OpenClaw automations.',
    images: [
      {
        url: 'https://startclaw.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'StartClaw',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StartClaw - One-Click OpenClaw Hosting',
    description: 'Launch your AI agent in 60 seconds.',
    images: ['https://startclaw.com/og-image.png'],
    creator: '@startclaw',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#7c3aed" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-gradient-to-br from-[#0a0a0f] via-[#111118] to-[#0f0f17] text-gray-100">
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}

// Toaster component (add this to handle toast notifications)
function Toaster({ position }: { position: string }) {
  return <div id="toast-root" />;
}
