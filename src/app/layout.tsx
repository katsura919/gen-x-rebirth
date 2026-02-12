import type { Metadata } from "next";
import { Playfair_Display, Libre_Franklin } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const libre = Libre_Franklin({
  variable: "--font-libre",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gen X Rebirth | Own Your Life",
  description: "A self-restorative reorientation for midlife women who are ready to rebuild a life that actually fits who they are now.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${libre.variable} antialiased bg-warm-cream text-warm-charcoal font-libre`}
      >
        {children}
      </body>
    </html>
  );
}
