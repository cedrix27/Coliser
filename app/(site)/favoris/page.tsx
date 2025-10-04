import { Heart } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ListingCard } from "@/components/modules/listings/listing-card";
import { Button } from "@/components/ui/button";
import { featuredListings } from "@/lib/data";

export default function FavoritesPage() {
  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-12">
        <div className="relative overflow-hidden rounded-[44px] border border-white/70 bg-white/85 p-10 shadow-[0_26px_80px_rgba(12,56,44,0.12)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(47,212,167,0.18)_0,_rgba(47,212,167,0)_55%)]" />
          <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-primary">
                Vos favoris
              </p>
              <h1 className="font-display text-4xl font-semibold text-foreground">
                Gardez un œil sur vos transporteurs préférés
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground">
                Recevez une notification avant leur prochain départ et gérez vos demandes en priorité.
              </p>
            </div>
            <Button size="lg" className="rounded-full px-6">
              <Heart className="mr-2 h-5 w-5" /> Activer les alertes
            </Button>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredListings.slice(0, 4).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </Container>
    </div>
  );
}
