import { MoonIcon, SunIcon } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"

/*
 * Le thème se changeait uniquement par la touche « d », sans aucun indice à
 * l'écran : un raccourci que personne ne peut deviner n'est pas une commande,
 * c'est un piège. Le bouton l'expose et rappelle le raccourci.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const sombre =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11"
      title="Éclairage du guichet (raccourci : d)"
      aria-label={
        sombre ? "Passer en éclairage de jour" : "Passer en éclairage de nuit"
      }
      aria-pressed={sombre}
      onClick={() => setTheme(sombre ? "light" : "dark")}
    >
      {sombre ? (
        <SunIcon className="size-[18px]" aria-hidden="true" />
      ) : (
        <MoonIcon className="size-[18px]" aria-hidden="true" />
      )}
    </Button>
  )
}
