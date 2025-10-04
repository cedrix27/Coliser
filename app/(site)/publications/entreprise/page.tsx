import { Container } from "@/components/layout/container";
import { PublicationForm } from "@/components/modules/forms/publication-form";

export default function CompanyPublicationPage() {
  return (
    <div className="pb-24 pt-16">
      <Container className="space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.32em] text-primary">
            Publication entreprise
          </p>
          <h1 className="font-display text-4xl font-semibold text-foreground">
            Planifiez vos envois récurrents
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
            Accès prioritaire à nos transporteurs premium, facturation centralisée et support dédié pour vos clients finaux.
          </p>
        </div>
        <div className="rounded-[44px] border border-white/70 bg-white/90 p-12 shadow-[0_30px_90px_rgba(12,56,44,0.15)]">
          <PublicationForm variant="entreprise" />
        </div>
      </Container>
    </div>
  );
}
