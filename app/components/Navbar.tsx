"use client";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-[#2b1a0f] via-[#3a1f12] to-[#1a0c08] shadow-lg border-b border-yellow-700">
      <div className="flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-yellow-400 drop-shadow-[0_0_6px_rgba(255,215,0,0.6)]">
          ZOO
        </h1>

        <div className="flex items-center">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded shadow-md transition-transform hover:scale-105 mr-5">
            Se Connecter
          </button>
          {/* Menu desktop */}
          <ul className="hidden md:flex space-x-6">
            <li>
              <a href="/" className="hover:text-yellow-300 transition-colors">
                Accueil
              </a>
            </li>
            <li>
              <a
                href="/cartes"
                className="hover:text-yellow-300 transition-colors"
              >
                Cartes
              </a>
            </li>
            <li>
              <a
                href="/cartes"
                className="hover:text-yellow-300 transition-colors"
              >
                Boutiques
              </a>
            </li>
            <li>
              <a
                href="/regles"
                className="hover:text-yellow-300 transition-colors"
              >
                Règles
              </a>
            </li>
            <li>
              <a
                href="/forum"
                className="hover:text-yellow-300 transition-colors"
              >
                À Propos
              </a>
            </li>
          </ul>
          {/* Bouton menu mobile */}
          <button
            className="md:hidden text-yellow-400 text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {isOpen && (
        <div className="md:hidden bg-[#1a0c08] border-t border-yellow-700">
          <ul className="flex flex-col items-center space-y-4 py-4">
            <li>
              <a href="/" className="hover:text-yellow-300">
                Accueil
              </a>
            </li>
            <li>
              <a href="/cartes" className="hover:text-yellow-300">
                Cartes
              </a>
            </li>
            <li>
              <a href="/cartes" className="hover:text-yellow-300">
                Boutiques
              </a>
            </li>
            <li>
              <a href="/regles" className="hover:text-yellow-300">
                Règles
              </a>
            </li>
            <li>
              <a href="/forum" className="hover:text-yellow-300">
                A propos
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
