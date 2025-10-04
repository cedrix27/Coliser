import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Container } from "./container";
import { Logo } from "./logo";

const footerLinks = {
  marketplace: [
    { label: "Annonces", href: "/annonces" },
    { label: "Acheter des kilos", href: "/annonces?type=achat" },
    { label: "Vendre des kilos", href: "/publications/particulier" },
    { label: "Entreprises", href: "/publications/entreprise" },
  ],
  resources: [
    { label: "Comment ça marche", href: "/comment-ca-marche" },
    { label: "Guide sécurité", href: "/securite" },
    { label: "Programme ambassadeur", href: "/programme" },
    { label: "Blog", href: "/blog" },
  ],
  legal: [
    { label: "Conditions", href: "/legal/conditions" },
    { label: "Confidentialité", href: "/legal/confidentialite" },
    { label: "Cookies", href: "/legal/cookies" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-white/50 bg-white/70 backdrop-blur-xl">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-6">
          <Logo direction="column" />
          <p className="max-w-sm text-sm text-muted-foreground">
            Coliser connecte voyageurs vérifiés, acheteurs et entreprises pour un transport de colis plus humain, rapide et sécurisé entre le Maroc et l’Afrique subsaharienne.
          </p>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" /> +212 6 00 00 00 00
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" /> hello@coliser.app
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Casablanca · Lomé · Dakar
            </span>
          </div>
        </div>
        <FooterColumn title="Marketplace" links={footerLinks.marketplace} />
        <FooterColumn title="Ressources" links={footerLinks.resources} />
        <FooterColumn title="Légal" links={footerLinks.legal} />
      </Container>
      <div className="border-t border-white/50 bg-white/60">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Coliser. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="https://wa.me/212600000000" className="hover:text-primary">
              WhatsApp
            </Link>
            <Link href="https://www.linkedin.com" className="hover:text-primary">
              LinkedIn
            </Link>
            <Link href="https://www.instagram.com" className="hover:text-primary">
              Instagram
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  links: { label: string; href: string }[];
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-display text-base font-semibold text-foreground/90">
        {title}
      </h3>
      <ul className="space-y-3 text-sm text-muted-foreground">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
