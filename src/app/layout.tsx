import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Wedding Atelier | Luxury Wedding & Event Planning",
  description:
    "Your Story. Our Artistry. A luxury wedding and event planning agency crafting bespoke weddings, destination celebrations, corporate events, and private soirées.",
  icons: {
    icon: "/images/logo-wa.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F8F5EF] font-sans text-[#292622] selection:bg-[#B69A72]/25 selection:text-[#292622] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
