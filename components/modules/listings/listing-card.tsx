import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, formatDateShort, formatKg, formatTime } from "@/lib/utils";
import type { Listing } from "@/lib/data";

interface ListingCardProps {
  listing: Listing;
  highlight?: boolean;
  className?: string;
}

export function ListingCard({ listing, highlight = false, className }: ListingCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-[0_18px_60px_rgba(15,64,49,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,64,49,0.12)]",
        highlight && "border-primary/40 bg-gradient-to-br from-white via-white to-primary/5",
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-16 top-[-60px] h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
            {listing.airline}
          </p>
          <h3 className="font-display text-xl font-semibold text-foreground">
            {listing.origin} → {listing.destination}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Départ {formatDateShort(listing.departure)} • {formatTime(listing.departure)}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2 text-right">
          <Badge variant="secondary" className="rounded-full bg-secondary/80 px-3 py-1 text-xs font-medium">
            {listing.transporter.type === "Entreprise" ? "Entreprise certifiée" : "Voyageur vérifié"}
          </Badge>
          <span className="text-sm font-medium text-muted-foreground">
            {formatKg(listing.availableKg)} kg dispos.
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14 border-2 border-white shadow-md shadow-primary/20">
            {listing.transporter.avatar ? (
              <AvatarImage
                src={listing.transporter.avatar}
                alt={listing.transporter.name}
              />
            ) : null}
            <AvatarFallback className="bg-gradient-to-br from-primary to-emerald-400 text-base font-semibold text-primary-foreground">
              {listing.transporter.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-display text-base font-semibold">
              {listing.transporter.name}
            </span>
            <span className="text-sm text-muted-foreground">
              {listing.transporter.rating.toFixed(1)} ★ · {listing.transporter.trips} trajets réalisés
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl bg-secondary/60 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Prix / kilo
            </p>
            <p className="font-display text-lg font-semibold text-primary">
              {listing.pricePerKg} dh
            </p>
          </div>
          <div className="rounded-2xl bg-muted/60 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Arrivée estimée
            </p>
            <p className="font-display text-lg font-semibold text-foreground">
              {formatDateShort(listing.arrival)} · {formatTime(listing.arrival)}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Autorisation valide & billet vérifié
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-full" asChild>
            <Link href={`/annonces/${listing.id}`}>Détails</Link>
          </Button>
          <Button size="sm" className="rounded-full" asChild>
            <Link href={`https://wa.me/212600000000?text=Bonjour%20Coliser%2C%20je%20souhaite%20réserver%20${listing.availableKg}%20kg%20sur%20${listing.origin}-${listing.destination}.`}>
              <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
