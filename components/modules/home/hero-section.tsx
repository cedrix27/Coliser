import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { ListingCard } from "@/components/modules/listings/listing-card";
import { dashboardHighlights, featuredListings } from "@/lib/data";

export function HeroSection() {
  const [firstListing] = featuredListings;

  return (
    <section className="relative overflow-hidden">
      <Container className="grid gap-12 py-16 md:grid-cols-[minmax(0,1.1fr)_1fr] md:py-24 lg:gap-16">
        <div className="space-y-8">
          <Badge className="rounded-full bg-primary/10 px-4 py-2 text-primary">
            <Sparkles className="mr-2 h-3.5 w-3.5" /> Marketplace numéro 1 Maroc ↔ Afrique
          </Badge>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Faites voyager vos colis avec des transporteurs <span className="bg-gradient-to-br from-primary to-emerald-500 bg-clip-text text-transparent">certifiés</span>
          </h1>
          <p className="text-lg text-muted-foreground sm:text-xl">
            Coliser connecte voyageurs fiables et entreprises logistiques pour acheminer vos colis plus vite entre le Maroc et l’Afrique de l’Ouest. Transparence, assurance et avis vérifiés au même endroit.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 text-base shadow-[0_18px_45px_rgba(47,212,167,0.3)]" asChild>
              <Link href="/inscription/particulier">Je vends mes kilos</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-primary/30 bg-white/60 px-8 text-base" asChild>
              <Link href="/annonces">Explorer les annonces</Link>
            </Button>
          </div>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {dashboardHighlights.map((stat) => (
              <div key={stat.title} className="rounded-3xl border border-white/80 bg-white/80 p-4 shadow-[0_20px_60px_rgba(9,44,36,0.08)]">
                <dt className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  {stat.title}
                </dt>
                <dd className="font-display text-2xl font-semibold text-foreground">
                  {stat.value}
                </dd>
                <p className="mt-1 text-sm text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative flex items-center justify-end">
          <div className="absolute inset-0 rounded-[44px] bg-gradient-to-br from-primary/20 via-emerald-100/60 to-transparent blur-2xl" />
          <div className="relative w-full max-w-md">
            <ListingCard listing={firstListing} highlight />
            <div className="mt-6 rounded-3xl bg-white/80 p-6 shadow-[0_18px_50px_rgba(13,62,46,0.12)] backdrop-blur">
              <p className="text-sm text-muted-foreground">
                « Mes clients reçoivent leurs marchandises en moins de 72h. Coliser gère la vérification des billets et le suivi, je me concentre sur mes ventes. »
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-foreground">Fatimata · CEO AfriSpices</p>
                  <p className="text-muted-foreground">Membre premium depuis 2023</p>
                </div>
                <Badge variant="secondary" className="rounded-full">Avis 5★</Badge>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
