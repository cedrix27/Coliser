import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ListingCard } from "@/components/modules/listings/listing-card";
import { Button } from "@/components/ui/button";
import { featuredListings } from "@/lib/data";

export function MarketplacePreview() {
  return (
    <section className="py-20">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-primary/80">
              Marketplace en temps réel
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Sélection des prochains départs vérifiés
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Des annonces mises à jour chaque heure, avec documents vérifiés par notre équipe modération. Réservez votre capacité en quelques minutes.
            </p>
          </div>
          <Button variant="ghost" asChild className="self-start rounded-full text-sm font-semibold text-primary">
            <Link href="/annonces">
              Voir toutes les annonces
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </Container>
    </section>
  );
}
