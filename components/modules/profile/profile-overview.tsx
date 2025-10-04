import { MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileOverviewProps {
  name: string;
  role: "Particulier" | "Entreprise";
  since: string;
  whatsapp: string;
  rating: number;
  reviewsCount: number;
  routes: string[];
  avatar?: string;
  availableKg?: number;
  pricePerKg?: number;
  nextTrip?: string;
}

export function ProfileOverview({
  name,
  role,
  since,
  whatsapp,
  rating,
  reviewsCount,
  routes,
  avatar,
  availableKg,
  pricePerKg,
  nextTrip,
}: ProfileOverviewProps) {
  return (
    <Card className="relative overflow-hidden rounded-[44px] border border-white/80 bg-white/90 p-8 shadow-[0_24px_80px_rgba(12,56,44,0.12)]">
      <div className="pointer-events-none absolute -right-28 -top-24 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
      <CardContent className="relative flex flex-col justify-between gap-8 p-0 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <Avatar className="h-24 w-24 border-4 border-white shadow-xl shadow-primary/30">
            {avatar ? <AvatarImage src={avatar} alt={name} /> : null}
            <AvatarFallback className="bg-gradient-to-br from-primary to-emerald-400 text-2xl font-semibold text-primary-foreground">
              {name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-3xl font-semibold text-foreground">
                {name}
              </h1>
              <Badge className="rounded-full bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-[0.32em] text-secondary-foreground">
                {role}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Membre depuis {since} · {routes.join(" · ")}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-medium text-primary">
                ★ {rating.toFixed(1)} ({reviewsCount} avis)
              </span>
              <span className="flex items-center gap-2 rounded-full bg-muted/60 px-4 py-1.5 text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> Identité & billet vérifiés
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl bg-secondary/60 p-6 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Prochain départ</p>
          <div className="grid grid-cols-2 gap-4">
            <ProfileMetric label="Disponible" value={`${availableKg ?? 0} kg`} />
            <ProfileMetric label="Prix / kg" value={`${pricePerKg ?? 0} dh`} />
          </div>
          <p className="text-sm text-muted-foreground">{nextTrip}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="sm" className="rounded-full" asChild>
              <Link href={`https://wa.me/${whatsapp}`}>
                <MessageCircle className="mr-1.5 h-4 w-4" /> Contacter sur WhatsApp
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              Ajouter aux favoris
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface ProfileMetricProps {
  label: string;
  value: string;
}

function ProfileMetric({ label, value }: ProfileMetricProps) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3 text-center shadow-inner shadow-primary/10">
      <p className="text-xs uppercase tracking-[0.32em] text-muted-foreground">
        {label}
      </p>
      <p className="font-display text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}
