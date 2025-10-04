import type { InputHTMLAttributes } from "react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function IndividualRegisterPage() {
  return (
    <Card className="mx-auto w-full max-w-5xl rounded-[36px] border border-white/70 bg-white/95 shadow-[0_40px_120px_rgba(12,56,44,0.15)]">
      <CardContent className="space-y-10 p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <Logo />
            <div>
              <h1 className="font-display text-3xl font-semibold text-foreground">
                Inscription voyageur particulier
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Fournissez vos pièces officielles. L’équipe Coliser vérifie votre identité et votre billet avant chaque publication. Vous pourrez ensuite vendre vos kilos en toute sécurité.
              </p>
            </div>
          </div>
          <div className="rounded-3xl bg-secondary/60 p-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Besoin d’un compte entreprise ?</p>
            <Button variant="outline" className="mt-4 w-full rounded-full" asChild>
              <Link href="/inscription/entreprise">Accéder au formulaire entreprise</Link>
            </Button>
          </div>
        </div>
        <form className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Nom" id="lastName" placeholder="Nom" required />
            <Field label="Prénom" id="firstName" placeholder="Prénom" required />
            <Field label="Date de naissance" id="birthdate" type="date" required />
            <Field label="Pays de naissance" id="country" placeholder="Pays" required />
            <Field label="Numéro de téléphone" id="phone" placeholder="+212 6 00 00 00 00" required />
            <Field label="Numéro WhatsApp" id="whatsapp" placeholder="+212 6 00 00 00 00" required />
            <Field label="Email" id="email" type="email" placeholder="vous@exemple.com" required />
            <Field label="Confirmation Email" id="confirmEmail" type="email" placeholder="vous@exemple.com" required />
            <Field label="Mot de passe" id="password" type="password" placeholder="••••••" required />
            <Field label="Confirmation mot de passe" id="confirmPassword" type="password" placeholder="••••••" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="document">Passeport (PDF ou image)</Label>
            <Input id="document" type="file" accept="application/pdf,image/*" className="h-14 rounded-2xl border-dashed" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Remarques</Label>
            <Textarea id="notes" placeholder="Partagez vos disponibilités, vos routes habituelles…" className="min-h-[120px] rounded-3xl" />
          </div>
          <div className="flex flex-col gap-4 text-sm text-muted-foreground">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              J’accepte les conditions générales et la charte sécurité Coliser.
            </label>
            <Button type="submit" size="lg" className="w-full rounded-full">
              Envoyer mon inscription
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
