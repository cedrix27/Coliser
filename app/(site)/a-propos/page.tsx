import { Container } from "@/components/layout/container";
import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    title: "Confiance",
    description:
      "Vérification manuelle de chaque billet et pièce d’identité. Des workflows de modération pour garantir des échanges sans fraude.",
  },
  {
    title: "Communauté",
    description:
      "Une communauté d’étudiants, de familles et d’entreprises qui se soutiennent pour rendre le transport de colis plus humain.",
  },
  {
    title: "Performance",
    description:
      "Intégrations logistiques, suivi en temps réel et analytics pour les clients professionnels qui veulent scaler leurs flux.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.32em] text-primary">
            À propos
          </p>
          <h1 className="font-display text-4xl font-semibold text-foreground">
            Nous réinventons le transport de colis entre le Maroc et l’Afrique subsaharienne
          </h1>
          <p className="text-lg text-muted-foreground">
            Coliser est née dans les campus internationaux de Casablanca. Nous transformons une pratique communautaire en expérience premium, sécurisée et régulée.
          </p>
        </header>
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_22px_70px_rgba(12,56,44,0.12)]">
              <CardContent className="space-y-4 p-0">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
