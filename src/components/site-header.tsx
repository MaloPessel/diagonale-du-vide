import { Badge } from "@/components/ui/badge"
import { BlocMarque } from "@/components/bloc-marque"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="border-b shadow-[0_1px_4px_oklch(0.31_0.19_264.6/0.1)]">
      {/*
        Rien ne se cache sur mobile : les deux meilleures lignes de la page
        étaient `hidden sm:block`, donc invisibles pour l'essentiel du public,
        qui arrive par un lien sur téléphone. Le bloc s'empile au lieu de
        disparaître.
      */}
      <div className="conteneur flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
        <BlocMarque devise />
        <div className="hidden h-12 w-px bg-border sm:block" aria-hidden="true" />
        <div className="min-w-0 basis-full sm:basis-auto">
          {/* L'adresse réelle du site : afficher un domaine qui n'est pas enregistré
              enverrait les curieux (et les aperçus de partage) dans le vide, le vrai. */}
          <p className="text-[17px] font-bold">{window.location.hostname}</p>
          <p className="text-[12.5px] text-muted-foreground">
            Le service (pas du tout) officiel de diagnostic de vacuité territoriale
          </p>
        </div>
        <div className="flex items-center gap-2 sm:ml-auto">
          <Badge variant="outline" className="font-mono text-[11px] sm:text-xs">
            Guichet n°0 — aucune file d'attente
          </Badge>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
