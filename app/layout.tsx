import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./component/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WebBrain Infotech | Digital Growth & Development Company",
    template: "%s | WebBrain Infotech",
  },
  description:
    "WebBrain Infotech is a leading web development and digital marketing company delivering SEO, PPC, UI/UX, and scalable technology solutions for global businesses.",
  keywords: [
    "Web Development Company",
    "SEO Company India",
    "Digital Marketing Agency",
    "UI UX Design",
    "PPC Services",
    "WebBrain Infotech",
  ],
  authors: [{ name: "WebBrain Infotech" }],
  creator: "WebBrain Infotech",
  metadataBase: new URL("https://www.webbraininfotech.com"),
  openGraph: {
    title: "WebBrain Infotech | Digital Growth & Technology Partner",
    description:
      "Trusted by global brands for SEO, PPC, web & app development. Build scalable, high-performance digital products with WebBrain Infotech.",
    url: "https://www.webbraininfotech.com",
    siteName: "WebBrain Infotech",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "WebBrain Infotech",
      },
    ],
    locale: "en_US",
    type: "website",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
          bg-slate-50
          text-slate-900
        `}
      >
        {/* Global Navigation */}
        <Navbar />

        {/* Page Content */}
        <main className="pt-28 lg:pt-32">
          {children}
        </main>
      </body>
    </html>
  );
}
