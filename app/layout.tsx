import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

// The same two fonts as the ePerfuma mobile app.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: "500",
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "ePerfuma", template: "%s | ePerfuma" },
  description: "Discover your signature scent.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
