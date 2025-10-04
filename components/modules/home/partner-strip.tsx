import { partners } from "@/lib/data";
import { Container } from "@/components/layout/container";

export function PartnerStrip() {
  return (
    <section className="border-y border-white/60 bg-white/70 py-10 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-sm font-medium text-muted-foreground">
        {partners.map((partner) => (
          <span
            key={partner}
            className="uppercase tracking-[0.4em] text-muted-foreground/80 transition-colors hover:text-primary"
          >
            {partner}
          </span>
        ))}
      </Container>
    </section>
  );
}
