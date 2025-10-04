import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { howItWorksForBuyers, howItWorksForTravellers } from "@/lib/data";

export function HowItWorksSection() {
  return (
    <section className="py-20">
      <Container className="space-y-16">
        <header className="max-w-3xl space-y-4">
          <Badge className="rounded-full bg-secondary px-4 py-2 text-secondary-foreground">
            Process sécurisés
          </Badge>
          <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Un cadre clair pour voyageurs et expéditeurs
          </h2>
          <p className="text-lg text-muted-foreground">
            Tout est pensé pour minimiser les frictions : documents validés, rappels automatiques, avis vérifiés et assistance 7j/7.
          </p>
        </header>
        <div className="grid gap-12 lg:grid-cols-2">
          <ProcessColumn
            title="Vous voyagez ?"
            accent="Vendez vos kilos en toute confiance"
            items={howItWorksForTravellers}
          />
          <ProcessColumn
            title="Vous expédiez ?"
            accent="Choisissez le transporteur idéal"
            items={howItWorksForBuyers}
            tone="emerald"
          />
        </div>
      </Container>
    </section>
  );
}

interface ProcessColumnProps {
  title: string;
  accent: string;
  items: { step: number; title: string; description: string }[];
  tone?: "emerald" | "sky";
}

function ProcessColumn({ title, accent, items, tone = "sky" }: ProcessColumnProps) {
  const accentClasses =
    tone === "emerald"
      ? "from-emerald-400/20 via-emerald-200/40 to-transparent"
      : "from-sky-300/20 via-sky-200/40 to-transparent";

  return (
    <div className="relative overflow-hidden rounded-[38px] border border-white/70 bg-white/80 p-10 shadow-[0_28px_80px_rgba(10,60,45,0.12)]">
      <div
        className={`pointer-events-none absolute inset-x-[-30%] top-[-40%] h-[320px] rounded-full bg-gradient-to-b ${accentClasses} blur-3xl`}
      />
      <div className="relative space-y-6">
        <div>
          <h3 className="font-display text-2xl font-semibold text-foreground">{title}</h3>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            {accent}
          </p>
        </div>
        <div className="space-y-8">
          {items.map((item) => (
            <div key={item.step} className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 font-display text-lg font-semibold text-primary">
                {item.step}
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
