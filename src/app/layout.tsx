import type { Metadata } from "next";
import { Rajdhani, DM_Sans } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bharat Enterprises – Hardware & Building Materials, Rudrapur",
  description:
    "Your one-stop hardware & building material store in Rudrapur — paints, pipes, cement, wires, sanitary fittings, and much more. Authorized Asian Paints dealer.",
  keywords: [
    "hardware store Rudrapur",
    "building materials Rudrapur",
    "Asian Paints dealer Rudrapur",
    "cement supplier US Nagar",
    "Bharat Enterprises",
    "Mo Sabir Ansari",
    "Fajalpur Mehrola",
  ],
  openGraph: {
    title: "Bharat Enterprises – Hardware & Building Materials",
    description: "Trusted hardware & building material supplier in Rudrapur, Uttarakhand.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${dmSans.variable}`}>
      <body className="bg-white text-gray-900 antialiased font-body">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
