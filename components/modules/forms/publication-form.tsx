import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface PublicationFormProps {
  variant: "particulier" | "entreprise";
}

const baseFields = [
  { id: "originCountry", label: "Pays de départ", placeholder: "Maroc" },
  { id: "originCity", label: "Ville de départ", placeholder: "Casablanca" },
  { id: "destinationCountry", label: "Pays d’arrivée", placeholder: "Togo" },
  { id: "destinationCity", label: "Ville d’arrivée", placeholder: "Lomé" },
  { id: "departureDate", label: "Date de départ", type: "date" },
  { id: "departureTime", label: "Heure de départ", type: "time" },
  { id: "arrivalDate", label: "Date d’arrivée", type: "date" },
  { id: "arrivalTime", label: "Heure d’arrivée", type: "time" },
  { id: "transportCompany", label: "Compagnie de transport", placeholder: "Royal Air Maroc" },
  { id: "flightNumber", label: "Numéro de vol", placeholder: "AT 573" },
  { id: "availableKg", label: "Nombre de kilos", type: "number", placeholder: "23" },
  { id: "pricePerKg", label: "Prix par kilo (dh)", type: "number", placeholder: "65" },
];

export function PublicationForm({ variant }: PublicationFormProps) {
  return (
    <form className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        {baseFields.map((field) => (
          <Field key={field.id} {...field} />
        ))}
        {variant === "particulier" && (
          <Field id="passport" label="Numéro de passeport" placeholder="AB123456" />
        )}
        {variant === "entreprise" && (
          <Field id="reference" label="Référence commande" placeholder="PO-2024-001" />
        )}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <FileField
          id="passportDoc"
          label={variant === "particulier" ? "Passeport (PDF ou image)" : "Document douanier"}
        />
        <FileField
          id="ticketDoc"
          label="Billet d’avion / Document de transport"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Informations complémentaires</Label>
        <Textarea
          id="notes"
          placeholder="Précisez le type de colis accepté, les horaires de remise, instructions particulières…"
          className="min-h-[140px] rounded-3xl"
        />
      </div>
      <div className="flex flex-col gap-4 text-sm text-muted-foreground">
        <label className="flex items-center gap-3">
          <input type="checkbox" className="h-4 w-4 rounded border-border" />
          Je certifie l’exactitude des informations fournies et accepte la charte Coliser.
        </label>
        <Button type="submit" size="lg" className="w-full rounded-full">
          Publier mon annonce
        </Button>
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
}

function Field({ id, label, placeholder, type = "text" }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className={cn("h-14 rounded-2xl", type === "number" && "[appearance:textfield]")}
      />
    </div>
  );
}

function FileField({ id, label }: { id: string; label: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type="file"
        className="h-14 rounded-2xl border-dashed"
      />
    </div>
  );
}
