import * as React from "react"
import { CircleAlertIcon, LocateFixedIcon, ShieldCheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { lireCoordonnees, positionEnParam, rendreVerdict, type Verdict } from "@/lib/geo"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CommuneSearch } from "@/components/commune-search"
import { VerdictPanel } from "@/components/verdict-panel"
import { RENDU } from "@/lib/rendu"
import { FranceMap } from "@/components/france-map"

type Statut = { message: string; erreur: boolean }

const TITRE_PAR_DEFAUT = "Suis-je dans la diagonale du vide ?"

function verdictDepuisUrl(): Verdict | null {
  const pos = new URLSearchParams(window.location.search).get("pos")
  const coords = pos && lireCoordonnees(pos)
  return coords ? rendreVerdict(coords.lat, coords.lng, "lien partagé") : null
}

export default function App() {
  // Un verdict partagé par lien (?pos=lat,lng) est prononcé dès le chargement
  const [verdict, setVerdict] = React.useState<Verdict | null>(verdictDepuisUrl)
  const [statut, setStatut] = React.useState<Statut>({ message: "", erreur: false })
  const [localisationEnCours, setLocalisationEnCours] = React.useState(false)
  // Les modes de saisie secondaires restent repliés : la page ne propose
  // qu'un seul geste tant que ce geste n'a pas échoué.
  const [saisieDepliee, setSaisieDepliee] = React.useState(() => verdictDepuisUrl() !== null)
  const verdictRef = React.useRef<HTMLDivElement>(null)
  const rechercheRef = React.useRef<HTMLDivElement>(null)
  const abandonRef = React.useRef(false)
  // Un verdict arrivé par lien est celui de quelqu'un d'autre : on ne fait pas
  // défiler la page par-dessus l'explication, et on invite à ouvrir son dossier.
  const [verdictDeTiers, setVerdictDeTiers] = React.useState(() => verdictDepuisUrl() !== null)

  function annoncerStatut(message: string, erreur = false) {
    setStatut({ message, erreur })
  }

  function deplierSaisie(focus = false) {
    setSaisieDepliee(true)
    if (focus) {
      window.requestAnimationFrame(() =>
        rechercheRef.current?.querySelector("input")?.focus()
      )
    }
  }

  function prononcer(lat: number, lng: number, origine: string) {
    setVerdict(rendreVerdict(lat, lng, origine))
    setVerdictDeTiers(false)
    annoncerStatut("")
    const url = new URL(window.location.href)
    url.searchParams.set("pos", positionEnParam(lat, lng))
    // pushState, pas replaceState : le bouton Retour doit ramener au verdict
    // précédent au lieu d'éjecter du site au milieu du parcours.
    window.history.pushState(null, "", url)
  }

  // Le bouton Retour du navigateur rejoue le verdict correspondant
  React.useEffect(() => {
    function surNavigation() {
      const v = verdictDepuisUrl()
      setVerdict(v)
      setVerdictDeTiers(v !== null)
      annoncerStatut("")
    }
    window.addEventListener("popstate", surNavigation)
    return () => window.removeEventListener("popstate", surNavigation)
  }, [])

  // Le titre de l'onglet porte le verdict : c'est aussi ce que voit le partage
  React.useEffect(() => {
    document.title = verdict
      ? `${RENDU[verdict.statut].tampon} — Diagonale du vide`
      : TITRE_PAR_DEFAUT
  }, [verdict])

  /*
   * Amener le tampon à l'écran quand il tombe. `center` et non `nearest` :
   * `nearest` fait le minimum, donc sur mobile la frappe se jouait collée au
   * bord bas de l'écran, là où personne ne regarde. Sur petit écran le
   * défilement est instantané pour que l'animation ne se joue pas pendant que
   * la page bouge encore.
   */
  React.useEffect(() => {
    if (!verdict || verdictDeTiers) return
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const petitEcran = window.matchMedia("(max-width: 1023px)").matches
    verdictRef.current?.scrollIntoView({
      behavior: reduit || petitEcran ? "auto" : "smooth",
      block: "center",
    })
  }, [verdict, verdictDeTiers])

  function localiser() {
    if (!navigator.geolocation) {
      annoncerStatut(
        "Votre navigateur ne permet pas la géolocalisation. Le service accepte une commune ou des coordonnées.",
        true
      )
      deplierSaisie(true)
      return
    }
    abandonRef.current = false
    setLocalisationEnCours(true)
    annoncerStatut("Instruction de la demande — relevé de votre position en cours…")
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (abandonRef.current) return
        setLocalisationEnCours(false)
        prononcer(pos.coords.latitude, pos.coords.longitude, "géolocalisation")
      },
      (err) => {
        if (abandonRef.current) return
        setLocalisationEnCours(false)
        annoncerStatut(
          err.code === 1
            ? "Localisation refusée. C'est votre droit ; le service accepte aussi une commune ou des coordonnées."
            : "Position introuvable. Le service accepte une commune ou des coordonnées.",
          true
        )
        // L'échec est le seul moment où les autres modes de saisie deviennent
        // utiles : c'est donc là qu'ils apparaissent.
        deplierSaisie(true)
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
    )
  }

  function abandonnerLocalisation() {
    abandonRef.current = true
    setLocalisationEnCours(false)
    annoncerStatut("Demande abandonnée. Le service n'insiste pas.")
    deplierSaisie(true)
  }

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />

      <main className="conteneur flex-1 pt-10 lg:pt-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <section aria-label="Diagnostic de vacuité territoriale" className="min-w-0">
            <h1 className="max-w-[16ch] text-[clamp(2.125rem,4.5vw,3.375rem)] leading-[1.04] font-extrabold tracking-[-0.025em]">
              Suis-je dans la diagonale du vide&nbsp;?
            </h1>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-muted-foreground">
              La «&nbsp;diagonale du vide&nbsp;» désigne la bande de faible densité de
              population qui traverse la France des Ardennes aux Landes. Localisez-vous
              ci-dessous pour savoir, en toute rigueur administrative, si vous êtes dans
              le vide.
            </p>

            {/* Un seul geste attendu, et la garantie posée juste à côté du
                bouton qui déclenche la demande d'autorisation — pas 1 500 px
                plus bas, dans le pied de page. */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <Button
                size="lg"
                onClick={localiser}
                disabled={localisationEnCours}
                className="h-12 px-6 text-[15px] font-semibold"
              >
                {localisationEnCours ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <LocateFixedIcon data-icon="inline-start" aria-hidden="true" />
                )}
                Me localiser
              </Button>
              {localisationEnCours && (
                <Button variant="ghost" className="h-12 px-4" onClick={abandonnerLocalisation}>
                  Abandonner
                </Button>
              )}
            </div>

            <p className="mt-3 flex max-w-[48ch] items-start gap-2 text-xs text-muted-foreground">
              <ShieldCheckIcon className="mt-px size-4 shrink-0" aria-hidden="true" />
              Le relevé est calculé dans votre navigateur. Aucune position n'est
              transmise au service, qui n'a d'ailleurs pas de serveur pour la
              recevoir.
            </p>

            {!saisieDepliee && (
              <p className="mt-5 text-sm text-muted-foreground">
                <button
                  type="button"
                  onClick={() => deplierSaisie(true)}
                  className="font-semibold text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  Saisir une commune ou des coordonnées
                </button>{" "}
                — pour instruire le dossier d'un tiers, ou par principe.
              </p>
            )}

            {saisieDepliee && (
              <div ref={rechercheRef} className="mt-6">
                <CommuneSearch onResultat={prononcer} onStatut={annoncerStatut} />
              </div>
            )}

            <p
              role="status"
              aria-live="polite"
              className={cn(
                "mt-4 flex min-h-6 items-start gap-1.5 text-sm",
                statut.erreur ? "text-destructive" : "text-muted-foreground"
              )}
            >
              {statut.erreur && (
                <CircleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              {statut.message}
            </p>
          </section>

          <aside aria-label="Carte de situation" className="min-w-0">
            <div className="lg:sticky lg:top-8">
              <FranceMap
                marker={verdict && { lat: verdict.lat, lng: verdict.lng }}
                onPick={(lat, lng) => prononcer(lat, lng, "point choisi sur la carte")}
              />
              <p className="mt-2 max-w-[65ch] text-xs text-muted-foreground">
                Tracé indicatif — la diagonale du vide n'a pas de frontière officielle,
                ce périmètre est une approximation à but purement récréatif.
              </p>
            </div>
          </aside>
        </div>

        {/*
         * Le verdict sort de la grille : quand il tombe, il prend la largeur du
         * document. C'est le climax de la page, il ne partage pas la ligne avec
         * la pièce jointe qui a servi à l'établir.
         */}
        <div ref={verdictRef} className={cn("cadre-verdict scroll-mt-8", verdict && "mt-12")}>
          {/*
            Le verdict est annoncé par un résumé dédié plutôt qu'en rendant tout
            le panneau « live » : sinon le lecteur d'écran récitait le relevé
            entier, boutons compris, et l'encart de mention interrompait
            l'annonce dont il fait partie.
          */}
          <p aria-live="polite" className="sr-only">
            {verdict &&
              `${RENDU[verdict.statut].tampon}. ${RENDU[verdict.statut].diagnostic(
                Math.round(verdict.distanceBord)
              )}${verdict.mentionSpeciale ? ` ${verdict.mentionSpeciale}` : ""}`}
          </p>
          {verdict && (
            // La clé re-frappe le tampon et re-sort le relevé à chaque verdict
            <VerdictPanel
              key={verdict.numeroDossier + verdict.origine}
              verdict={verdict}
              onMeLocaliser={verdictDeTiers ? localiser : undefined}
            />
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
