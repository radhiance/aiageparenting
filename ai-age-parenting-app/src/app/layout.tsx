import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/ui/Footer";
import { BookingModal } from "@/components/booking/BookingModal";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" });

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "AI Age Parenting | Child Development Assessment for Ages 3–6",
  description: "Discover your child’s developmental growth opportunities across curiosity, creativity, communication, compassion, and critical thinking.",
  openGraph: {
    title: "AI Age Parenting | Child Development Assessment",
    description: "Discover your child’s developmental growth opportunities.",
    url: "https://aiageparenting.com",
    siteName: "AI Age Parenting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Age Parenting | Child Development Assessment",
    description: "Discover your child’s developmental growth opportunities.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen font-sans antialiased flex flex-col", inter.variable, plusJakarta.variable)}>
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <BookingModal />
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
