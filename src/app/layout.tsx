import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/portfolio";
import { ClientLayout } from "@/components/layout/ClientLayout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

export const viewport = {
  themeColor: "#F7F5F0",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.domain),
  title: `${SITE_META.name} — ${SITE_META.role} · ${SITE_META.location.split(',')[0]}`,
  description: "UI/UX designer focused on accessible, human-centred digital experiences for Indian users. 3 case studies: mParivahan redesign, Budget Flow finance app, Healthconnect healthcare app.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: "UI/UX designer focused on accessible, human-centred digital experiences for Indian users.",
    url: SITE_META.domain,
    siteName: SITE_META.name,
    images: [
      {
        url: "/og-image.jpg", // Create a placeholder in public folder
        width: 1200,
        height: 630,
        alt: `${SITE_META.name} Portfolio`,
      },
    ],
  },
  alternates: {
    canonical: "/",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const saved = localStorage.getItem('portfolio_theme');
                  const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  const theme = saved || system;
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} antialiased min-h-screen flex flex-col overflow-x-hidden`}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}

