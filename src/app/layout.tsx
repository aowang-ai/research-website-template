import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { aboutMe } from "@/data/aboutme";
import { customMetadata } from "@/data/title-description";

const sans = localFont({
  src: "./fonts/geist.woff2",
  weight: "100 900",
  variable: "--geist",
});
const serif = localFont({
  src: "./fonts/source-serif-4.woff2",
  weight: "200 900",
  variable: "--source",
});

const { title, description, keywords } = customMetadata;
export const metadata: Metadata = {
  title,
  description,
  keywords,
  authors: [{ name: aboutMe.name }],
  creator: aboutMe.name,
  publisher: aboutMe.name,
  metadataBase: new URL("https://zhiwenchen.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: aboutMe.name,
    title,
    description,
    images: [{ url: aboutMe.imageUrl, width: 1279, height: 1400, alt: aboutMe.name }],
  },
  twitter: { card: "summary", title, description, images: [aboutMe.imageUrl] },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + " " + serif.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
