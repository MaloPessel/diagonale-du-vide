/*
 * Génère public/og.png, la carte de partage.
 *
 * C'est la surface la plus vue du produit : dix personnes voient l'aperçu dans
 * une conversation de groupe pour une qui ouvre le lien. Elle est composée ici
 * plutôt que dessinée à la main pour rester synchronisée avec la géométrie et
 * les couleurs réelles du site.
 *
 *   npm run og
 *
 * Le résultat est versionné dans public/ : c'est un asset du site, pas une
 * sortie de build, et le déploiement n'a pas à embarquer un rasteriseur natif.
 * À relancer après toute modification de FRANCE, CORSE, DIAGONALE, du
 * bloc-marque ou des couleurs de marque.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { Resvg } from "@resvg/resvg-js"
import ts from "typescript"

const racine = resolve(dirname(fileURLToPath(import.meta.url)), "..")

/*
 * La géométrie vient de src/lib/geo.ts, source unique : une carte de partage
 * qui diverge du site est pire que pas de carte du tout. Le module est
 * transpilé à la volée, ce Node n'exécutant pas le TypeScript nativement.
 */
const { outputText } = ts.transpileModule(
  readFileSync(resolve(racine, "src/lib/geo.ts"), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }
)
const { CORSE, DIAGONALE, FRANCE, VB, toPath } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
)

// Couleurs figées : le rendu hors navigateur n'a ni tokens ni thème
const ENCRE = "#191d24"
const GRIS = "#4d535e"
const PAPIER = "#f6f6fc"
const BLEU = "#000091"
const ROUGE = "#d40c1a"
const BORD = "#c9ccd4"

const W = 1200
const H = 630

// La carte est posée à droite, réduite depuis le viewBox du site
const ECHELLE = 0.96
const CARTE_X = W - VB.w * ECHELLE - 56
const CARTE_Y = (H - VB.h * ECHELLE) / 2

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <pattern id="hachures" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="${BLEU}" opacity="0.07"/>
      <line x1="0" y1="0" x2="0" y2="9" stroke="${BLEU}" stroke-width="1.7" opacity="0.5"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="${PAPIER}"/>

  <!-- Carte de situation, en filigrane de document -->
  <g transform="translate(${CARTE_X} ${CARTE_Y}) scale(${ECHELLE})" opacity="0.9">
    <path d="${toPath(FRANCE)}" fill="#ffffff" stroke="${ENCRE}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${toPath(CORSE)}" fill="#ffffff" stroke="${ENCRE}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${toPath(DIAGONALE)}" fill="url(#hachures)" stroke="${BLEU}" stroke-width="1.6" stroke-dasharray="5 4"/>
  </g>

  <!-- Bloc-marque -->
  <g transform="translate(64 60)">
    <g>
      <rect x="0" y="0" width="14" height="30" fill="${BLEU}"/>
      <rect x="14" y="0" width="14" height="30" fill="#ffffff"/>
      <rect x="28" y="0" width="14" height="30" fill="${ROUGE}"/>
      <rect x="0" y="0" width="42" height="30" fill="none" stroke="${BORD}" stroke-width="1"/>
    </g>
    <text x="0" y="58" font-family="Archivo" font-size="23" font-weight="800" letter-spacing="0.5" fill="${ENCRE}">RÉPUBLIQUE</text>
    <text x="0" y="83" font-family="Archivo" font-size="23" font-weight="800" letter-spacing="0.5" fill="${ENCRE}">DU VIDE</text>
    <text x="0" y="107" font-family="Archivo" font-size="16" font-style="italic" fill="${GRIS}">Vide, Calme, Tranquillité</text>
  </g>

  <!-- Objet du document -->
  <text x="64" y="248" font-family="Archivo" font-size="60" font-weight="800" letter-spacing="-1.4" fill="${ENCRE}">Suis-je dans la</text>
  <text x="64" y="312" font-family="Archivo" font-size="60" font-weight="800" letter-spacing="-1.4" fill="${ENCRE}">diagonale du vide&#160;?</text>

  <!-- Tampon -->
  <g transform="translate(64 356) rotate(-2.5)">
    <rect x="0" y="0" width="452" height="132" fill="none" stroke="${BLEU}" stroke-width="4"/>
    <rect x="7" y="7" width="438" height="118" fill="none" stroke="${BLEU}" stroke-width="1.6"/>
    <text x="226" y="41" text-anchor="middle" font-family="Archivo" font-size="12" font-weight="700" letter-spacing="1.9" fill="${BLEU}">RÉPUBLIQUE DU VIDE — DIRECTION DU DIAGNOSTIC</text>
    <text x="226" y="82" text-anchor="middle" font-family="Archivo" font-size="30" font-weight="800" letter-spacing="0.4" fill="${BLEU}">DIAGNOSTIC DE VACUITÉ</text>
    <text x="226" y="110" text-anchor="middle" font-family="Courier Prime" font-size="13" fill="${BLEU}">DÉLIVRÉ SUR PLACE · SANS APPEL</text>
  </g>

  <text x="64" y="520" font-family="Archivo" font-size="19" fill="${GRIS}">Document délivré immédiatement, gratuitement, et sans aucune valeur.</text>

  <!-- Pied : la ligne de guichet -->
  <line x1="64" y1="556" x2="${W - 64}" y2="556" stroke="${BORD}" stroke-width="1"/>
  <text x="64" y="583" font-family="Courier Prime" font-size="15" fill="${GRIS}">diagonale-du-vide.fr</text>
  <text x="${W - 64}" y="583" text-anchor="end" font-family="Courier Prime" font-size="15" fill="${GRIS}">Guichet n°0 — aucune file d'attente</text>
</svg>`

const rendu = new Resvg(svg, {
  fitTo: { mode: "width", value: W },
  font: {
    // Les .woff2 de @fontsource ne sont pas lisibles par le moteur de rendu :
    // les mêmes familles sont donc versionnées en TTF dans scripts/fonts
    // (Archivo et Courier Prime, sous licence OFL, licences jointes).
    fontFiles: [
      resolve(racine, "scripts/fonts/archivo.ttf"),
      resolve(racine, "scripts/fonts/courier-prime.ttf"),
    ],
    defaultFontFamily: "Archivo",
    loadSystemFonts: false,
  },
})

writeFileSync(resolve(racine, "public/og.png"), rendu.render().asPng())
console.log("public/og.png généré")
