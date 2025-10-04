import { Container } from "@/components/layout/container";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { featuredListings } from "@/lib/data";

const segments = [
  {
    title: "Particuliers ambassadeurs",
    description:
      "Voyageurs fréquents accompagnés par l’équipe Coliser. Documents validés avant chaque départ et avis contrôlés.",
  },
  {
    title: "Entreprises certifiées",
    description:
      "Logisticiens partenaires avec SLA. Facture et assurance disponibles, suivi proactif pour vos flux récurrents.",
  },
  {
    title: "Ambassadeurs campus",
    description:
      "Étudiants internationaux formés par Coliser pour transporter vos colis pendant les périodes d’examen et vacances.",
  },
];

export default function TransportersPage() {
  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-12">
        <header className="space-y-4">
          <Badge className="rounded-full bg-secondary px-4 py-2 text-secondary-foreground">
            Réseau de confiance
          </Badge>
          <h1 className="font-display text-4xl font-semibold text-foreground">
            Des transporteurs triés sur le volet
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Chaque profil est vérifié manuellement. Nous contrôlons les pièces d’identité, les billets et les historiques d’avis pour maintenir un niveau d’exigence premium.
          </p>
        </header>
        <div className="grid gap-8 md:grid-cols-3">
          {segments.map((segment) => (
            <Card key={segment.title} className="h-full rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_22px_70px_rgba(12,56,44,0.12)]">
              <CardContent className="space-y-4 p-0">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {segment.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {segment.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Les profils les plus demandés cette semaine
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredListings.slice(0, 3).map((listing) => (
              <Card
                key={listing.id}
                className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(12,56,44,0.15)]"
              >
                <CardContent className="space-y-4 p-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                        {listing.transporter.type}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {listing.transporter.name}
                      </h3>
                    </div>
                    <Badge variant="secondary" className="rounded-full">
                      {listing.transporter.rating.toFixed(1)} ★
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {listing.origin} → {listing.destination} · {listing.pricePerKg} dh/kg · {listing.availableKg} kg
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
