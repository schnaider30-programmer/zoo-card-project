import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Accueil | ZOO TCG",
  description:
    "ZOO TCG est un jeu de cartes imaginé par Beauplan Dane Kelly, passionné de Trading Card Games.  Il s'agit d'un jeu accessible à un large public, capable d’offrir à la fois un loisir, une expérience compétitive, et même de véritables Opportunités financières.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-gradient-to-b from-gray-900 to-black text-white min-h-screen">
        <Navbar />
        <main className="mx-auto">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
