import { BlocMarque } from "@/components/bloc-marque"

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="conteneur flex flex-col gap-3 py-8">
        <BlocMarque taille="footer" />
        <p className="max-w-[75ch] text-sm text-muted-foreground">
          Aucune donnée n'est envoyée nulle part&nbsp;: la géolocalisation est traitée
          uniquement dans votre navigateur. La recherche de commune interroge l'API
          Adresse (data.gouv.fr). Ce site n'engage ni la République, ni le vide.
        </p>
        {/* Pleine encre : c'est la meilleure ligne du pied de page, elle ne
            mérite pas d'être la moins lisible de la page. */}
        <p className="text-xs text-muted-foreground">
          Réclamations&nbsp;: adressez-vous au vide, il écoute · Temps d'attente
          constaté au guichet&nbsp;: 0 minute depuis 1947
        </p>
        {/* Les vraies mentions légales (obligatoires, LCEN art. 6) : la parodie
            s'arrête là où commence la loi. */}
        <details className="text-xs text-muted-foreground">
          <summary className="w-fit cursor-pointer font-semibold underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
            Mentions légales
          </summary>
          <dl className="mt-3 grid max-w-[75ch] gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
            <dt className="font-semibold text-foreground">Éditeur</dt>
            <dd>
              Malo Pessel, à titre personnel et non commercial. Contact&nbsp;:{" "}
              <a
                href="https://github.com/MaloPessel/diagonale-du-vide/issues"
                className="underline underline-offset-4"
              >
                GitHub
              </a>
              .
            </dd>
            <dt className="font-semibold text-foreground">Directeur de la publication</dt>
            <dd>Malo Pessel</dd>
            <dt className="font-semibold text-foreground">Hébergeur</dt>
            <dd>Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis</dd>
            <dt className="font-semibold text-foreground">Données personnelles</dt>
            <dd>
              Aucune collecte, aucun cookie, aucun suivi. La position est calculée dans
              votre navigateur, qui garde aussi votre choix de thème&nbsp;; seule une
              recherche de commune est envoyée à l'API Adresse de l'État.
            </dd>
            <dt className="font-semibold text-foreground">Avertissement</dt>
            <dd>
              Site parodique, sans lien avec l'État ni aucune administration. Le tracé de
              la diagonale est approximatif et récréatif.
            </dd>
          </dl>
        </details>
      </div>
    </footer>
  )
}
