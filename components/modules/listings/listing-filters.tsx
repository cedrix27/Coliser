import { Filter, MapPin, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function ListingFilters({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "glass-pane grid grid-cols-1 gap-4 rounded-3xl p-6 shadow-[0_30px_80px_rgba(12,56,44,0.12)] md:grid-cols-[1.4fr,repeat(3,1fr)]",
        className,
      )}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
        <Input
          className="h-12 rounded-2xl border-none bg-white/70 pl-11 text-base text-foreground shadow-inner shadow-primary/5 placeholder:text-muted-foreground/70"
          placeholder="Ville de départ ou d’arrivée"
        />
      </div>
      <Select defaultValue="prochaines-departs">
        <SelectTrigger className="h-12 rounded-2xl border-none bg-white/70 text-left text-base font-medium text-foreground shadow-inner shadow-primary/5">
          <MapPin className="mr-2 h-4 w-4 text-primary" />
          <SelectValue placeholder="Type de trajet" />
        </SelectTrigger>
        <SelectContent className="rounded-2xl border border-border/60 bg-white">
          <SelectItem value="prochaines-departs">Départs cette semaine</SelectItem>
          <SelectItem value="long-courrier">Long courrier</SelectItem>
          <SelectItem value="express">Urgent 48h</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="filtre-prix">
        <SelectTrigger className="h-12 rounded-2xl border-none bg-white/70 text-left text-base font-medium text-foreground shadow-inner shadow-primary/5">
          <SlidersHorizontal className="mr-2 h-4 w-4 text-primary" />
          <SelectValue placeholder="Budget" />
        </SelectTrigger>
        <SelectContent className="rounded-2xl border border-border/60 bg-white">
          <SelectItem value="filtre-prix">Moins de 50 dh / kg</SelectItem>
          <SelectItem value="filtre-prix-70">Moins de 70 dh / kg</SelectItem>
          <SelectItem value="premium">Transporteurs premium</SelectItem>
        </SelectContent>
      </Select>
      <Button className="h-12 rounded-2xl text-base font-semibold shadow-[0_12px_30px_rgba(47,212,167,0.25)]">
        <Filter className="mr-2 h-4 w-4" />
        Lancer la recherche
      </Button>
    </div>
  );
}
