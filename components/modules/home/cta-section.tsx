import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[44px] border border-white/70 bg-gradient-to-br from-primary via-emerald-400 to-sky-400 p-10 text-white shadow-[0_28px_90px_rgba(18,83,66,0.45)]">
          <div className="absolute inset-y-0 right-[-20%] hidden w-1/2 rounded-full bg-white/20 blur-3xl lg:block" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="text-sm uppercase tracking-[0.42em] text-white/80">
                Prêt à rejoindre la communauté ?
              </p>
              <h2 className="font-display text-3xl font-semibold leading-snug lg:text-4xl">
                Transformez chaque voyage en opportunité. Coliser vous accompagne de la vérification à la livraison.
              </h2>
            </div>
            <div className="flex flex-col gap-4 text-sm font-medium lg:flex-row">
              <Button
                size="lg"
                className="rounded-full bg-white text-primary hover:bg-white/90"
                asChild
              >
                <Link href="/inscription/particulier">Créer un compte voyageur</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/70 bg-transparent text-white hover:bg-white/10"
                asChild
              >
                <Link href="/inscription/entreprise">Espace entreprise</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
