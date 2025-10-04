import { Container } from "@/components/layout/container";
import { ListingCard } from "@/components/modules/listings/listing-card";
import { ListingFilters } from "@/components/modules/listings/listing-filters";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { featuredListings } from "@/lib/data";

export default function ListingsPage() {
  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-10">
        <header className="space-y-4">
          <Badge className="rounded-full bg-secondary px-4 py-2 text-secondary-foreground">
            Trouver le transporteur idéal
          </Badge>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl font-semibold text-foreground">Annonces vérifiées</h1>
              <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
                Comparez les trajets, vérifiez les avis et contactez les transporteurs directement sur WhatsApp une fois connecté.
              </p>
            </div>
            <div className="rounded-3xl border border-white/80 bg-white/70 px-6 py-4 text-sm text-muted-foreground shadow-[0_18px_60px_rgba(12,56,44,0.12)]">
              148 annonces actives · Dernière mise à jour il y a 12 minutes
            </div>
          </div>
        </header>
        <ListingFilters />
        <Separator className="my-6" />
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredListings.concat(featuredListings).map((listing, index) => (
            <ListingCard key={`${listing.id}-${index}`} listing={listing} />
          ))}
        </div>
      </Container>
    </div>
  );
}
