import Image from "next/image";

export default function DeckCard() {
  return (
    <div className="bg-gradient-to-b from-[#2b1a0f] via-[#3a1f12] to-[#1a0c08] p-6 rounded-lg shadow-lg hover:scale-105 transition-transform">
      <h2 className="text-2xl font-bold mb-2 text-yellow-400 drop-shadow-[0_0_6px_rgba(255,215,0,0.6)]">
        Créez votre deck
      </h2>
      <Image
        src="/deck-creation.png"
        alt="Créez votre deck"
        width={400}
        height={250}
        className="mx-auto mb-4 rounded-lg object-cover border border-yellow-700 shadow-[0_0_20px_rgba(255,215,0,0.4)]"
      />

      <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 rounded-full mb-4 shadow-[0_0_10px_rgba(255,215,0,0.6)]"></div>

      <div className=""></div>
      <p className="text-gray-200 mb-4 bg-black/40 px-4 py-2 rounded-lg">
        Assemblez votre deck ultime et préparez-vous au combat !
      </p>
      <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded shadow-md transition-transform hover:scale-105">
        Personnaliser
      </button>
    </div>
  );
}
