import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Orbitron, Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const title = 'R3ACTR - Student-Led Software Innovation';
const description =
  'R3ACTR is a student-led software startup building intelligent, impactful, and accessible digital solutions. We specialize in AI, Full-Stack, Mobile Development, and UI/UX design.';
const url = 'https://www.r3actr.com';


export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "R3ACTR",
    "student startup",
    "software development",
    "AI",
    "machine learning",
    "full stack",
    "mobile development",
    "UI/UX design",
    "SemSync",
    "KTU",
    "student innovation"
  ],
  metadataBase: new URL(url),
  openGraph: {
    type: 'website',
    url: url,
    title: title,
    description: description,
    images: [
      {
        url: '/images/rfretr.png',
        width: 1200,
        height: 630,
        alt: 'R3ACTR Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: title,
    description: description,
    images: ['/images/rfretr.png'],
  },
  verification: {
    google: 'UxZm8TRlYXQwnN3FSNL8_YWDoyHx-UwmSqfQSN9fD_s',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{scrollBehavior:'smooth'}}>
      <body className={`${orbitron.variable} ${inter.variable} font-display antialiased bg-background`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
