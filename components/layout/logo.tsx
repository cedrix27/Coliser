import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  direction?: "row" | "column";
}

export function Logo({ className, direction = "row" }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-3 text-foreground transition-colors hover:text-primary", 
        direction === "column" && "flex-col items-start gap-2",
        className,
      )}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-emerald-400 to-sky-400 text-lg font-semibold text-primary-foreground shadow-lg shadow-emerald-200/60">
        C
      </span>
      <div className="flex flex-col">
        <span className="font-display text-lg font-semibold tracking-tight">Coliser</span>
        <span className="text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground">
          Travel light · Earn more
        </span>
      </div>
    </Link>
  );
}
