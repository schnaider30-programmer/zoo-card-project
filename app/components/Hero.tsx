"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section className="relative w-full h-[80vh] md:h-screen overflow-hidden">
      {/* Fond visuel avec parallax */}
      <motion.div style={{ y }} className="absolute inset-0 opacity-40">
        {/* Version desktop */}
        <Image
          src="/dragon-banner-desktop.png"
          alt="Dragon épique"
          fill
          className="object-cover hidden md:block"
          priority
        />
        {/* Version mobile recadrée */}
        <Image
          src="/dragon-banner-mobile.png"
          alt="Dragon épique"
          fill
          className="object-cover block md:hidden"
          priority
        />
      </motion.div>

      {/* Contenu principal */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 md:text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]">
          Prêt pour le Duel ?
        </h1>
        <p className="text-sm sm:text-base md:text-xl mb-8 text-gray-200 bg-black/40 px-4 py-2 drop-shadow-[0_0_1px_rgba(255,215,0,0.4)] rounded-lg max-w-xl">
          COMBATTEZ & COLLECTIONNEZ des CARTES ÉPIQUES !
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:space-x-6">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg transition-transform hover:scale-105">
            Jouer maintenant
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg transition-transform hover:scale-105">
            Découvrir les cartes
          </button>
        </div>
      </div>
    </section>
  );
}
