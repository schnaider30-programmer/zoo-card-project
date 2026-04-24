import Image from "next/image";

export default function DuelCard() {
  return (
    <div className="bg-gradient-to-b from-[#1d1410] via-[#281a14] to-[#100b08] p-6 rounded-lg shadow-lg hover:scale-105 transition-transform">
      <h2 className="text-2xl font-bold mb-2 text-orange-400 drop-shadow-[0_0_6px_rgba(255,80,0,0.6)]">
        Affrontez d'autres joueurs
      </h2>
      <Image
        src="/duel-battle.png"
        alt="Affrontez d'autres joueurs"
        width={400}
        height={250}
        className="mx-auto mb-4 rounded-lg object-cover border border-red-700 shadow-[0_0_20px_rgba(255,80,0,0.4)]"
      />
      <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 rounded-full mb-4 shadow-[0_0_10px_rgba(255,215,0,0.6)]"></div>

      <p className="text-gray-200 mb-4 bg-black/50 px-4 py-2 rounded-lg">
        Combattez en ligne et devenez le maître des duels !
      </p>
      <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded shadow-md transition-transform hover:scale-105">
        Jouer maintenant
      </button>
    </div>
  );
}
