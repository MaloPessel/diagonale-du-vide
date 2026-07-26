import * as React from "react"
import { CheckIcon, InfoIcon, Link2Icon, LocateFixedIcon, Share2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import { formatCoords, formatDate, lienDuVerdict, type Verdict } from "@/lib/geo"
import { RENDU } from "@/lib/rendu"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function Tampon({ verdict }: { verdict: Verdict }) {
  const { tampon, encre } = RENDU[verdict.statut]
  return (
    <div className={cn("stamp inline-block border-2 border-current p-[3px]", encre)}>
      <div className="flex flex-col items-center gap-1 border border-current px-5 py-3 text-center sm:px-7 sm:py-4">
        <span className="text-[10px] font-bold tracking-[0.16em] uppercase">
          République du vide — Direction du diagnostic
        </span>
        <span className="text-[clamp(1.45rem,5.2vw,2.35rem)] leading-[1.08] font-extrabold tracking-[0.01em] uppercase">
          {tampon}
        </span>
        <span className="font-mono text-[11px] uppercase">
          le {formatDate(verdict.date)} · sans appel
        </span>
      </div>
    </div>
  )
}

function LigneDossier({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t pt-3 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-sm font-semibold">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  )
}

/*
 * Partage : feuille native en premier (un pouce, une appli), presse-papiers
 * ensuite, et si les deux sont hors service on affiche le lien plutôt que de
 * laisser un bouton muet — un guichet qui ne répond pas n'est pas un guichet.
 */
function BoutonPartage({ verdict }: { verdict: Verdict }) {
  const [etat, setEtat] = React.useState<"repos" | "copie" | "manuel">("repos")
  const minuterieRef = React.useRef<number>(undefined)
  const lienRef = React.useRef<HTMLInputElement>(null)
  const lien = lienDuVerdict(verdict)

  React.useEffect(() => () => window.clearTimeout(minuterieRef.current), [])

  React.useEffect(() => {
    if (etat === "manuel") lienRef.current?.select()
  }, [etat])

  async function partager() {
    const partageNatif = navigator.share
    if (partageNatif) {
      try {
        await partageNatif.call(navigator, {
          title: "Diagonale du vide",
          text: `${RENDU[verdict.statut].tampon}. Vérifiez votre propre situation :`,
          url: lien,
        })
        return
      } catch (err) {
        // Annulation volontaire : ne rien faire, ne rien dire
        if (err instanceof DOMException && err.name === "AbortError") return
      }
    }
    try {
      await navigator.clipboard.writeText(lien)
      setEtat("copie")
      window.clearTimeout(minuterieRef.current)
      minuterieRef.current = window.setTimeout(() => setEtat("repos"), 2500)
    } catch {
      setEtat("manuel")
    }
  }

  const Icone = etat === "copie" ? CheckIcon : "share" in navigator ? Share2Icon : Link2Icon

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Button variant="outline" className="self-start" onClick={() => void partager()}>
        <Icone data-icon="inline-start" aria-hidden="true" />
        {etat === "copie" ? "Lien copié" : "Transmettre le verdict"}
      </Button>
      {etat === "manuel" && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Copie automatique indisponible. Le lien est ci-dessous, à recopier
          manuellement, comme au guichet.
          <input
            ref={lienRef}
            readOnly
            value={lien}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full max-w-[42ch] border bg-muted/40 px-2 py-1 font-mono text-[11px] text-foreground"
          />
        </label>
      )}
    </div>
  )
}

type VerdictPanelProps = {
  verdict: Verdict
  /* Proposé quand le verdict est celui d'un tiers, arrivé par lien partagé */
  onMeLocaliser?: () => void
}

export function VerdictPanel({ verdict, onMeLocaliser }: VerdictPanelProps) {
  return (
    // `items-start` : le tampon se dimensionne sur son texte. Étiré à la
    // largeur du document, ce n'est plus un tampon, c'est une bannière.
    <div className="flex flex-col items-start gap-5">
      <Tampon verdict={verdict} />

      <Card className="rise-in w-full">
        <CardHeader className="border-b">
          <CardTitle as="h2">Relevé de situation territoriale</CardTitle>
          <CardDescription>
            Document délivré immédiatement, gratuitement, et sans aucune valeur.
          </CardDescription>
          <CardAction>
            <Badge variant="secondary" className="font-mono">
              N° {verdict.numeroDossier}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-col gap-3">
            <LigneDossier label="Position analysée">
              <span className="font-mono">{formatCoords(verdict.lat, verdict.lng)}</span>
              <span className="block text-xs text-muted-foreground">
                Source&nbsp;: {verdict.origine}
              </span>
            </LigneDossier>
            <LigneDossier label="Diagnostic">
              <span className="block max-w-[65ch]">
                {RENDU[verdict.statut].diagnostic(Math.round(verdict.distanceBord))}
              </span>
            </LigneDossier>
            {verdict.mentionSpeciale && (
              <div className="border-t pt-3">
                <dt className="sr-only">Mention spéciale du service</dt>
                <dd>
                  {/* `note`, pas `alert` : en `alert` (assertif) la mention
                      interrompait l'annonce du verdict qui la contient. */}
                  <Alert role="note">
                    <InfoIcon aria-hidden="true" />
                    <AlertTitle>Mention spéciale du service</AlertTitle>
                    <AlertDescription>{verdict.mentionSpeciale}</AlertDescription>
                  </Alert>
                </dd>
              </div>
            )}
          </dl>
        </CardContent>
        <CardFooter className="flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <BoutonPartage verdict={verdict} />
          {onMeLocaliser ? (
            // Le visiteur arrivé par lien consulte le dossier d'un autre : le
            // service l'invite à ouvrir le sien plutôt qu'à repartir.
            <Button onClick={onMeLocaliser} className="h-11 px-5 font-semibold">
              <LocateFixedIcon data-icon="inline-start" aria-hidden="true" />
              Et moi&nbsp;? Ouvrir mon dossier
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">
              Notifier votre entourage est à votre charge.
            </p>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
