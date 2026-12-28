import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { siteUrl } from "@/components/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const title = "Muhammad Usman Khan | AI Engineer & Data Scientist";
const description =
  "AI engineer and data scientist in Karachi, building agents, voice receptionists, chatbots and web apps.";

// The share image is src/app/opengraph-image.png; Next.js adds its tags.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", url: "/", siteName: "Muhammad Usman Khan", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Everyone starts in light mode. This applies a saved dark choice before the
// first paint, so the page never flashes white.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
