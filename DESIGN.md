# Design

Système visuel de diagonale-du-vide.fr — une parodie soignée du design de l'État
français (DSFR). La règle d'or : plus ça a l'air vrai, plus c'est drôle. Chaque
choix visuel imite la grammaire d'un service public, jamais celle d'une landing
page.

## Mode

Persuade — le design EST le produit. Une seule page, un seul geste (obtenir son
verdict), un climax (le tampon). La page n'expose qu'une action à l'arrivée ;
la recherche de commune et les coordonnées se déplient à la demande, ou
d'elles-mêmes si la géolocalisation échoue.

## Couleurs

Stratégie « committed » : le bleu République porte l'identité, le blanc papier
domine, le rouge Marianne et le vert « avis favorable » sont réservés au sens.
Tokens OKLCH dans `src/index.css`, consommés via les rôles shadcn
(`bg-primary`, `text-muted-foreground`, …). Jamais de couleur brute dans les
composants.

| Rôle | Light | Usage |
|---|---|---|
| `--primary` | `oklch(0.31 0.19 264.6)` | Bleu République (≈ #02158e) : actions, hachures, bloc-marque, tampon insulaire |
| `--foreground` | `oklch(0.22 0.015 264)` | Encre, teintée bleu (jamais chaude) |
| `--destructive` | `oklch(0.55 0.22 27)` | Rouge Marianne : tampon défavorable, erreurs, marqueur carte |
| `--success` | `oklch(0.5 0.115 152)` | Vert : tampon « vous êtes dans le vide » (être dans le vide est favorable) |
| `--muted` / `--secondary` | `oklch(0.96~ 0.01 274)` | Fonds administratifs bleutés (façon #F5F5FE du DSFR) |
| `--background` | `oklch(0.985 0.005 274)` | Papier très légèrement bleuté : la fiche blanche s'en détache |
| `--input` | `oklch(0.62 0.02 264)` | Contour de champ, ≥ 3:1 — c'est un contrôle, pas un filet |
| `--radius` | `0rem` | Angles droits partout : c'est le DSFR, pas une app SaaS |

Un thème sombre complet existe (`.dark`, appliqué avant le premier rendu par un
script en tête de `index.html`, puis piloté par `ThemeProvider`). Il se change
par le bouton d'éclairage du bloc d'en-tête, ou par la touche `d` hors champ de
saisie et hors contrôle. En sombre le bleu République est éclairci
(`oklch(0.7 0.175 264.6)`) mais garde sa saturation : un bleu pastel n'est plus
une identité. Le blanc du tricolore est du blanc pur, jamais la couleur de fond.

Contrastes vérifiés par calcul (OKLCH → sRGB → luminance WCAG) dans les deux
thèmes : tout le texte ≥ 4.5:1, `--input` et `--ring` ≥ 3:1. `--border` reste un
filet décoratif à ~1.5:1, comme les séparateurs du DSFR — il ne délimite aucun
contrôle.

## Typographie

- **Archivo Variable** (`--font-sans`) : grotesque strict, cousin libre de la
  Marianne officielle. Poids 400–800 ; l'extrabold 800 sert le H1 et le
  bloc-marque en capitales.
- **Courier Prime** (`--font-mono`) : la machine à écrire du dossier
  administratif. Réservé aux *valeurs* de document : coordonnées, n° de
  dossier, badges de guichet, étiquettes de la carte.
- H1 : `clamp(2.125rem → 3.375rem)`, tracking −0.025em, `text-wrap: balance`.
- Corps : 65–75ch max, contrastes ≥ 4.5:1 (muted-foreground à L 0.44 minimum).

## Composants clés

- **Bloc-marque** (`site-header.tsx`) : mini drapeau tricolore, « RÉPUBLIQUE DU
  VIDE » empilé en capitales, devise italique. Répété en signature de footer.
- **Tampon** (`verdict-panel.tsx`, `.stamp`) : double bordure `border-current`,
  rotation −2.5°, texte en capitales + date + « sans appel ». Animation
  `stamp-slam` (frappe : scale 1.62 → 1, origine haute, ease-out expo). Vert =
  dans le vide, rouge = dehors, bleu = vide insulaire (Corse), gris = hors
  France. Il se dimensionne sur son texte et occupe sa propre bande, sous la
  grille : le verdict ne partage pas sa ligne avec la pièce qui l'a établi.
- **Relevé de situation** : Card shadcn pleine largeur, header bordé, badge mono
  « N° AAAA-VIDE-XXXXX » (millésime dérivé de la position, donc stable pour un
  lien partagé), lignes dt/dd séparées par un filet haut, mention spéciale
  (easter egg) en `Alert` `role="note"`. Pied : « Transmettre le verdict »
  (partage natif → presse-papiers → lien affiché en clair) et, pour une arrivée
  par lien, « Et moi ? Ouvrir mon dossier ».
- **Carte de situation** (`france-map.tsx`) : document cartographique — mer
  `muted`, graticule discret avec étiquettes de degrés en mono, France **et
  Corse** en `card` cerclées d'encre, diagonale hachurée bleue en pointillés,
  villes de repère en mono, relevé de coordonnées au survol. Clic = test d'un
  point ; au clavier, réticule pilotable aux flèches (Maj pour accélérer) et
  Entrée pour soumettre.
- **Aperçu de partage** (`scripts/og.mjs` → `public/og.png`) : composé à partir
  de la géométrie réelle de `geo.ts`, régénéré à chaque build. C'est la surface
  la plus vue du produit.
- **Recherche** (`commune-search.tsx`) : Field + InputGroup shadcn, combobox
  accessible (flèches, Entrée, Échap, `aria-activedescendant`), suggestions en
  liste `popover` absolue.

## Motion

Trois animations, toutes au service du moment administratif, toutes annulées
sous `prefers-reduced-motion` :

1. `stamp-slam` — la frappe du tampon (0.34s, cubic-bezier(0.16,1,0.3,1)).
2. `marker-ping` — **une** pulsation du halo, déclenchée 0.42s après la frappe :
   la carte ne tire pas l'œil pendant le seul moment qui compte.
3. `rise-in` — le relevé qui sort du guichet (0.4s, léger délai après le tampon).

Le tampon est amené à l'écran en `block: "center"`, et sans défilement animé
sous `lg` pour que l'animation ne se joue pas pendant que la page bouge encore.

Pas de reveal-on-scroll, pas de stagger décoratif : un service public ne fait
pas de cinéma, il tamponne.

## Voix (UX copy)

Français administratif impeccable, chute pince-sans-rire en fin de phrase.
Exemples canoniques : « Document délivré immédiatement, gratuitement, et sans
aucune valeur. » ; « Notifier votre entourage est à votre charge. » ;
« Échelle : vague ». L'humour ne vient jamais d'emojis ni d'exclamations.

## Interdits

- Coins arrondis, ombres portées douces, glassmorphism : rien de « app ».
- Couleurs hors tokens ; chaleur (crème/beige) dans les neutres.
- Ton potache, emojis, points d'exclamation.
- Casser l'illusion : tout nouvel élément doit pouvoir passer pour une vraie
  rubrique de service public.
- Cacher une bonne ligne sur mobile (`hidden sm:block`) : le public arrive par
  un lien, sur téléphone. Ce qui ne tient pas s'empile, ne disparaît pas.
- Un échec muet. Toute action qui ne peut pas aboutir le dit, en voix
  administrative, et nomme le recours.
