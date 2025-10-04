export type Listing = {
  id: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  pricePerKg: number;
  availableKg: number;
  transporter: {
    name: string;
    rating: number;
    trips: number;
    avatar: string;
    type: "Particulier" | "Entreprise";
  };
  airline: string;
};

export const featuredListings: Listing[] = [
  {
    id: "rabat-lome",
    origin: "Rabat",
    destination: "Lomé",
    departure: "2025-01-12T10:20:00.000Z",
    arrival: "2025-01-12T16:50:00.000Z",
    pricePerKg: 65,
    availableKg: 23,
    transporter: {
      name: "Kodjo Lawson",
      rating: 4.9,
      trips: 48,
      avatar: "",
      type: "Particulier",
    },
    airline: "Royal Air Maroc",
  },
  {
    id: "casa-libreville",
    origin: "Casablanca",
    destination: "Libreville",
    departure: "2025-01-18T08:10:00.000Z",
    arrival: "2025-01-18T13:40:00.000Z",
    pricePerKg: 72,
    availableKg: 30,
    transporter: {
      name: "AirTrans Afrique",
      rating: 4.7,
      trips: 132,
      avatar: "",
      type: "Entreprise",
    },
    airline: "Air Maroc Cargo",
  },
  {
    id: "dakar-casa",
    origin: "Dakar",
    destination: "Casablanca",
    departure: "2025-01-22T22:20:00.000Z",
    arrival: "2025-01-23T02:05:00.000Z",
    pricePerKg: 58,
    availableKg: 18,
    transporter: {
      name: "Mariam Sidi",
      rating: 5,
      trips: 24,
      avatar: "",
      type: "Particulier",
    },
    airline: "Transair",
  },
  {
    id: "paris-dakar",
    origin: "Paris",
    destination: "Dakar",
    departure: "2025-02-02T11:30:00.000Z",
    arrival: "2025-02-02T17:25:00.000Z",
    pricePerKg: 83,
    availableKg: 40,
    transporter: {
      name: "SkyBridge Logistics",
      rating: 4.8,
      trips: 208,
      avatar: "",
      type: "Entreprise",
    },
    airline: "Air France",
  },
];

export const testimonials = [
  {
    id: "lome-rabat",
    route: "Lomé → Rabat",
    rating: 5,
    comment:
      "Service impeccable. Mon colis est arrivé en 48h avec suivi WhatsApp, merci Coliser!",
    author: "Larissa",
    role: "Créatrice de mode",
  },
  {
    id: "rabat-lome",
    route: "Rabat → Lomé",
    rating: 5,
    comment:
      "Grâce aux transporteurs vérifiés, j’ai sécurisé mes marchandises sans stress.",
    author: "Abu",
    role: "Entrepreneur agro",
  },
  {
    id: "lome-dakar",
    route: "Lomé → Dakar",
    rating: 4,
    comment:
      "Process simple, équipe réactive. J’ai pu suivre chaque étape du voyage.",
    author: "Sika",
    role: "Consultante import",
  },
];

export const partners = [
  "Royal Air Maroc",
  "DHL Express",
  "Gozem",
  "Air Côte d’Ivoire",
  "La Poste Maroc",
  "Ecobank",
];

export const howItWorksForTravellers = [
  {
    step: 1,
    title: "Soumettez votre billet",
    description:
      "Chargez votre billet et précisez votre capacité restante. Notre équipe valide sous 12h.",
  },
  {
    step: 2,
    title: "Recevez des demandes",
    description:
      "Les acheteurs vous contactent sur WhatsApp avec le détail des colis à transporter.",
  },
  {
    step: 3,
    title: "Gagnez par kilo",
    description:
      "Remettez les colis au comptoir et sécurisez votre rémunération avec le code Coliser.",
  },
];

export const howItWorksForBuyers = [
  {
    step: 1,
    title: "Trouver un trajet",
    description:
      "Filtrez par ville, date et budget. Comparez les profils vérifiés et leurs notes.",
  },
  {
    step: 2,
    title: "Confirmez via WhatsApp",
    description:
      "Discutez directement avec le transporteur et validez la remise en main propre.",
  },
  {
    step: 3,
    title: "Suivi & avis",
    description:
      "Recevez des rappels jusqu’à la livraison et laissez un avis pour récompenser le sérieux.",
  },
];

export const dashboardHighlights = [
  {
    title: "Vendeurs vérifiés",
    value: "2 350",
    description: "Transporteurs actifs ayant soumis un billet valide sur les 90 derniers jours.",
  },
  {
    title: "Kilos sécurisés",
    value: "18 640",
    description: "Capacité transmise par la communauté depuis janvier 2024.",
  },
  {
    title: "Satisfaction",
    value: "4.9/5",
    description: "Note moyenne donnée par les acheteurs sur 1 200 transactions revues.",
  },
];
