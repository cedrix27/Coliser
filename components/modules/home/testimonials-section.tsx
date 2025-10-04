import { Container } from "@/components/layout/container";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="pb-20">
      <Container className="space-y-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-primary">
              Avis vérifiés
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Ils parlent de leur expérience Coliser
            </h2>
          </div>
          <p className="max-w-xl text-base text-muted-foreground">
            Chaque avis est lié à une transaction validée. Notre équipe modère et vérifie les identités pour garantir une communauté de confiance.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="h-full rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(12,56,44,0.12)]"
            >
              <CardContent className="space-y-5 p-0">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="text-base leading-relaxed text-foreground">
                  {testimonial.comment}
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p>{testimonial.role}</p>
                  <p className="text-xs uppercase tracking-[0.32em] text-muted-foreground/70">
                    {testimonial.route}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
