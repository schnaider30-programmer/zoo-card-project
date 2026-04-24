import DeckCard from "@/app/components/DeckCard";
import DuelCard from "@/app/components/DuelCard";
import RewardsCard from "@/app/components/RewardsCard"

export default function Features() {
  return (
    <section className="grid md:grid-cols-3 gap-8 py-16 px-6 text-center">
      {/* Créez votre deck */}
      <DeckCard />

      {/* Affrontez d'autres joueurs */}
      <DuelCard />

      {/* Quêtes & Récompenses */}
     <RewardsCard />
          
    </section>
  );
}
