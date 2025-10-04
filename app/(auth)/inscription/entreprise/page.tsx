import type { InputHTMLAttributes } from "react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function CompanyRegisterPage() {
  return (
    <Card className="mx-auto w-full max-w-5xl rounded-[36px] border border-white/70 bg-white/95 shadow-[0_40px_120px_rgba(12,56,44,0.15)]">
      <CardContent className="space-y-10 p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <Logo />
            <div>
              <h1 className="font-display text-3xl font-semibold text-foreground">
                Espace entreprises & transitaires
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Accédez à un réseau de transporteurs fiables, des outils de suivi en temps réel et un accompagnement dédié pour vos flux réguliers.
              </p>
            </div>
          </div>
          <div className="rounded-3xl bg-secondary/60 p-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Vous êtes un voyageur particulier ?</p>
            <Button variant="outline" className="mt-4 w-full rounded-full" asChild>
              <Link href="/inscription/particulier">Formulaire particulier</Link>
            </Button>
          </div>
        </div>
        <form className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Nom de l’entreprise" id="companyName" placeholder="Entreprise" required />
            <Field label="Domaine d’activité" id="sector" placeholder="Import/export" required />
            <Field label="Date de création" id="creationDate" type="date" required />
            <Field label="Pays" id="country" placeholder="Maroc" required />
            <Field label="Ville" id="city" placeholder="Casablanca" required />
            <Field label="ICE" id="ice" placeholder="123456789" required />
            <Field label="Téléphone" id="phone" placeholder="+212 6 00 00 00 00" required />
            <Field label="Email" id="email" type="email" placeholder="contact@entreprise.com" required />
            <Field label="WhatsApp" id="whatsapp" placeholder="+212 6 00 00 00 00" required />
            <Field label="Mot de passe" id="password" type="password" placeholder="••••••" required />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <FileField label="Extrait RC / KBIS" id="rc" />
            <FileField label="Pièce d’identité du gérant" id="id" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="needs">Volume estimé / objectifs</Label>
            <Textarea id="needs" placeholder="Décrivez vos besoins logistiques, destinations, fréquences…" className="min-h-[140px] rounded-3xl" />
          </div>
          <div className="flex flex-col gap-4 text-sm text-muted-foreground">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              J’accepte les conditions générales et l’accord de confidentialité entreprise.
            </label>
            <Button type="submit" size="lg" className="w-full rounded-full">
              Envoyer ma demande d’onboarding
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

function Field({ label, id, className, ...props }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...props} className={cn("h-14 rounded-2xl", className)} />
    </div>
  );
}

function FileField({ label, id }: { label: string; id: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="file" className="h-14 rounded-2xl border-dashed" />
    </div>
  );
}
