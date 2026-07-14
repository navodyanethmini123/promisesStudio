import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Promises Foto Studio | Luxury Cinematic Wedding Photography",
    template: "%s | Promises Foto Studio",
  },
  description: "Promises Foto Studio is a premium, luxury wedding and cinematic events photography brand. We capture sacred promises, delivering memories in stunning cinematic art.",
  keywords: ["wedding photography", "luxury wedding photographer", "cinematography", "pre-wedding photoshoots", "maternity shoots", "fashion photography", "commercial shoots"],
  authors: [{ name: "Promises Foto Studio" }],
  openGraph: {
    title: "Promises Foto Studio | Luxury Cinematic Wedding Photography",
    description: "Premium, luxury wedding and cinematic events photography. Capturing promises, delivering memories.",
    type: "website",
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
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth`}
    >
      <body className="bg-luxury-black text-white min-h-screen flex flex-col font-sans antialiased overflow-x-hidden">
        {/* Scroll Progress Bar at the top */}
        <ScrollProgress />

        {/* Global Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col pt-[80px]">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Scroll To Top float button */}
        <ScrollToTop />
      </body>
    </html>
  );
}
