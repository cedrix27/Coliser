import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { ProfileInsights } from "@/components/modules/profile/profile-insights";
import { ProfileOverview } from "@/components/modules/profile/profile-overview";
import { ProfileReviews } from "@/components/modules/profile/profile-reviews";

const reviews = [
  {
    id: "1",
    route: "Rabat → Lomé",
    rating: 5,
    author: "Larissa",
    date: "5 mai 2024",
    comment:
      "Super communication, Kodjo a partagé son heure d’embarquement et le suivi bagage. Colis arrivé en 48h.",
  },
  {
    id: "2",
    route: "Lomé → Rabat",
    rating: 5,
    author: "Abu",
    date: "15 janv. 2024",
    comment:
      "Livraison sans accroc, et surtout très respectueux des instructions. Je recommande.",
  },
  {
    id: "3",
    route: "Lomé → Dakar",
    rating: 4,
    author: "Sika",
    date: "12 déc. 2024",
    comment:
      "Un peu de retard dû à la compagnie, mais Kodjo m’a tenu informée. Colis arrivé intact.",
  },
];

const insights = [
  {
    label: "Taux de satisfaction",
    value: "98%",
    description: "Basé sur 48 trajets validés et notés par la communauté Coliser.",
  },
  {
    label: "Kilos transportés",
    value: "612 kg",
    description: "Capacité cumulée acheminée sur la ligne Rabat ↔ Lomé en 2024.",
  },
  {
    label: "Temps moyen de livraison",
    value: "36 h",
    description: "Entre la remise et la récupération du colis par le destinataire.",
  },
];

export const metadata: Metadata = {
  title: "Profil transporteur",
};

interface ProfilePageProps {
  params: { slug: string };
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { slug } = params;

  const profile = {
    slug,
    name: "Kodjo Lawson",
    role: "Particulier" as const,
    since: "2020",
    whatsapp: "22890000000",
    rating: 4.9,
    reviewsCount: 48,
    routes: ["Rabat", "Lomé", "Dakar"],
    availableKg: 23,
    pricePerKg: 65,
    nextTrip: "Départ le 12 janvier · RAM AT 573",
  };

  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-12">
        <ProfileOverview {...profile} />
        <ProfileInsights insights={insights} />
        <ProfileReviews reviews={reviews} />
      </Container>
    </div>
  );
}
