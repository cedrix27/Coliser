import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <Card className="mx-auto w-full max-w-3xl rounded-[36px] border border-white/70 bg-white/90 shadow-[0_40px_120px_rgba(12,56,44,0.15)]">
      <CardContent className="grid gap-10 p-10 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <Logo direction="column" />
          <div className="space-y-4">
            <h1 className="font-display text-3xl font-semibold text-foreground">
              Heureux de vous revoir
            </h1>
            <p className="text-sm text-muted-foreground">
              Connectez-vous pour accéder à vos annonces, vos documents vérifiés et vos conversations WhatsApp.
            </p>
          </div>
          <div className="space-y-4 rounded-3xl bg-secondary/60 p-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Nouveau sur Coliser ?</p>
            <Button asChild className="w-full rounded-full">
              <Link href="/inscription/particulier">Créer mon compte</Link>
            </Button>
          </div>
        </div>
        <form className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="vous@exemple.com" required className="h-12 rounded-2xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" type="password" placeholder="••••••••" required className="h-12 rounded-2xl" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              Se souvenir de moi
            </label>
            <Link href="#" className="font-medium text-primary">
              Mot de passe oublié ?
            </Link>
          </div>
          <Button type="submit" size="lg" className="w-full rounded-full">
            Connexion
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
