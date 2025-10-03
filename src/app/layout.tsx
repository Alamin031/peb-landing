import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Perplexity Premium Coupon Codes – Instant Worldwide Delivery",
  description: "Buy verified Perplexity coupon codes with instant email delivery. Secure checkout, multi-currency support, and 24/7 global support.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Perplexity Premium Coupon Codes",
    description: "Instant worldwide delivery. Secure & trusted.",
    url: "https://example.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Perplexity Premium Coupon Codes",
    description: "Instant worldwide delivery. Secure & trusted.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
