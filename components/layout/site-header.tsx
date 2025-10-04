"use client";

import { useMemo } from "react";
import { Menu, PhoneCall } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Container } from "./container";
import { Logo } from "./logo";

const navigation = [
  { label: "Annonces", href: "/annonces" },
  { label: "Transporteurs", href: "/transporteurs" },
  { label: "Particuliers", href: "/inscription/particulier" },
  { label: "Entreprises", href: "/inscription/entreprise" },
  { label: "À propos", href: "/a-propos" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const active = useMemo(() => pathname?.split("?")[0], [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl">
      <div className="border-b border-white/50 bg-white/80 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
        <Container className="flex h-20 items-center justify-between">
          <Logo className="shrink-0" />
          <nav className="hidden items-center gap-10 text-sm font-medium lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-primary",
                  active === item.href
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="ghost" asChild>
              <Link href="/connexion">Connexion</Link>
            </Button>
            <Button className="shadow-[0_12px_30px_rgba(47,212,167,0.35)]" asChild>
              <Link href="/inscription/particulier">Rejoindre Coliser</Link>
            </Button>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="lg:hidden"
                aria-label="Ouvrir le menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs">
              <SheetHeader className="mb-6 text-left">
                <SheetTitle>
                  <Logo className="gap-3" direction="column" />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active === item.href
                        ? "bg-secondary text-primary"
                        : "hover:bg-muted/60",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Separator className="my-6" />
              <div className="flex flex-col gap-3">
                <Button variant="outline" asChild>
                  <Link href="/connexion">Connexion</Link>
                </Button>
                <Button asChild>
                  <Link href="/inscription/particulier">Créer un compte</Link>
                </Button>
              </div>
              <Separator className="my-6" />
              <Link
                href="https://wa.me/212600000000"
                className="flex items-center gap-3 rounded-xl bg-secondary/80 px-4 py-3 text-sm font-medium text-secondary-foreground transition hover:bg-secondary"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <PhoneCall className="h-5 w-5" />
                </span>
                Assistance WhatsApp
              </Link>
            </SheetContent>
          </Sheet>
        </Container>
      </div>
    </header>
  );
}
