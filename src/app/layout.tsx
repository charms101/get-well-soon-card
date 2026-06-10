import type { Metadata } from "next";
import { Quicksand, Caveat } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Get Well Soon! 🌷",
  description: "Sending you love, rest, and healing vibes. The skateboard won this round, but your comeback is loading!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${caveat.variable} h-full antialiased custom-scrollbar`}
    >
      <body className="min-h-full flex flex-col bg-warm-ivory text-soft-brown">
        {children}
      </body>
    </html>
  );
}
