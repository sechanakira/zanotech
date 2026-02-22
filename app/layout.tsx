import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; // Keep original fonts as per request implies standard look or if valid
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zano Technologies | Premium Nearshoring for UK Companies",
  description: "Zano Technologies connects UK businesses with elite South African software developers. Expert Java & Golang consulting. Ideally located in the same time zone for seamless nearshoring.",
  keywords: [
    "nearshoring",
    "UK tech talent",
    "South African developers",
    "software consulting",
    "Java developers",
    "Golang developers",
    "Python developers",
    "C# developers",
    "remote engineering teams",
    "time zone aligned",
    "staff augmentation",
    "London tech"
  ],
  openGraph: {
    title: "Zano Technologies | Premium Nearshoring for UK Companies",
    description: "Access elite software engineering talent from South Africa. Seamless time zone alignment for UK businesses.",
    type: "website",
    locale: "en_GB",
    url: "https://zanotech.co.za",
    siteName: "Zano Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zano Technologies | Nearshoring Experts",
    description: "Elite South African developers for UK tech teams. Same time zone, superior quality.",
  },
  metadataBase: new URL("https://zanotech.co.za"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
