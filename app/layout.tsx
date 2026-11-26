import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Leo Huang — Full-Stack Developer",
  description:
    "Huang Long Yin (Leo) is a full-stack developer and PolyU MScIT student building .NET APIs and React / Next.js interfaces in Hong Kong.",
  authors: [{ name: "Huang Long Yin, Leo" }],
  keywords: [
    "Leo Huang",
    "Huang Long Yin",
    "full-stack developer",
    "Next.js",
    ".NET",
    "React",
    "Hong Kong",
    "PolyU MScIT",
  ],
  openGraph: {
    title: "Leo Huang — Full-Stack Developer",
    description:
      "PolyU MScIT student building .NET APIs and React / Next.js interfaces. See selected projects and get in touch.",
    type: "website",
    locale: "en_HK",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-slate-900">{children}</body>
    </html>
  );
}
