import { CtaSection } from "@/components/modules/home/cta-section";
import { HeroSection } from "@/components/modules/home/hero-section";
import { HowItWorksSection } from "@/components/modules/home/how-it-works";
import { MarketplacePreview } from "@/components/modules/home/marketplace-preview";
import { PartnerStrip } from "@/components/modules/home/partner-strip";
import { TestimonialsSection } from "@/components/modules/home/testimonials-section";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <PartnerStrip />
      <MarketplacePreview />
      <HowItWorksSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}
