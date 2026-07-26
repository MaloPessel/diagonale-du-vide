export type LatLng = [lat: number, lng: number]

/* ---------- Données géographiques ---------- */

// Contour simplifié de la France métropolitaine [lat, lng].
// Le tracé longe la côte légèrement au large : les îles habitées (Ouessant,
// Bréhat, Groix, Belle-Île, Yeu, Noirmoutier, Ré, Oléron, Porquerolles) doivent
// tomber dedans, sans quoi le service déclare des Français hors de France.
export const FRANCE: LatLng[] = [
  // Frontière nord-est : mer du Nord, Belgique, Luxembourg, Allemagne
  [51.09, 2.55], [50.78, 3.28], [50.5, 4.15], [50.15, 4.85], [49.79, 5.45],
  [49.46, 5.82], [49.55, 6.37], [49.18, 6.75], [49.08, 7.45], [49.05, 8.23],
  // Rhin, jusqu'à Bâle
  [48.6, 7.8], [48.05, 7.55], [47.55, 7.6],
  // Jura, décrochement autour de Genève, puis le Chablais au bord du Léman
  [47.2, 6.95], [46.95, 6.45], [46.72, 6.1], [46.28, 5.98], [46.13, 6.08],
  [46.15, 6.32], [46.33, 6.35], [46.42, 6.5], [46.44, 6.62], [46.4, 6.82],
  // Alpes, du Léman à la Méditerranée
  [46.2, 6.8], [45.98, 6.85], [45.95, 6.95], [45.78, 7.05], [45.45, 6.88],
  [45.05, 6.65], [44.6, 6.98], [44.15, 7.7], [43.78, 7.55],
  // Côte méditerranéenne, d'est en ouest
  [43.42, 7.1], [43.2, 6.72], [42.92, 6.35], [42.95, 5.85], [43.1, 5.2],
  [43.05, 4.6], [43.15, 3.9], [42.95, 3.3], [42.42, 3.18],
  // Pyrénées, de la Méditerranée à l'Atlantique
  [42.48, 2.05], [42.33, 1.72], [42.62, 1.45], [42.7, 0.3], [42.95, -0.75],
  [43.3, -1.45], [43.4, -1.8],
  // Façade atlantique, du Pays basque à la pointe de Bretagne
  [43.75, -1.55], [44.7, -1.42], [45.6, -1.42], [46.32, -1.55], [46.68, -2.48],
  [46.98, -2.6], [47.3, -2.6], [47.25, -3.3], [47.6, -3.6], [47.75, -4.55],
  [48.15, -5.18], [48.62, -5.15],
  // Côtes nord de la Bretagne et de la Normandie, jusqu'à Dunkerque
  [48.86, -4.12], [48.95, -3.05], [48.75, -2.05], [48.88, -1.62], [49.3, -1.62],
  [49.75, -1.98], [49.74, -1.25], [49.35, -0.9], [49.42, -0.2], [49.8, 0.07],
  [49.95, 0.6], [50.2, 1.3], [50.72, 1.5], [50.95, 1.78],
]

// La Corse, territoire distinct : la diagonale ne traverse pas la mer.
export const CORSE: LatLng[] = [
  [43.02, 9.38], [42.98, 9.52], [42.62, 9.58], [42.28, 9.58], [41.85, 9.45],
  [41.35, 9.3], [41.33, 8.92], [41.55, 8.72], [41.8, 8.5], [42.12, 8.48],
  [42.35, 8.58], [42.6, 8.7], [42.83, 8.95], [42.95, 9.28],
]

// Périmètre approximatif de la diagonale du vide [lat, lng]
export const DIAGONALE: LatLng[] = [
  [50.05, 4.85], [49.3, 5.85], [48.3, 5.9], [47.6, 5.5], [47.2, 4.7], [46.4, 4.3],
  [46.0, 3.4], [45.5, 3.6], [44.4, 3.9], [43.9, 3.2], [43.1, 2.0], [42.9, 0.5],
  [43.0, -0.4], [43.5, -0.9], [44.3, -0.9], [44.6, 0.0], [45.4, 0.4], [45.9, 0.9],
  [46.8, 1.4], [47.5, 2.3], [48.2, 3.5], [48.9, 4.3], [49.6, 4.4],
]

// Source unique des coordonnées de villes (repères carte + mentions spéciales)
export const VILLES = {
  paris: [48.8566, 2.3522],
  lille: [50.6292, 3.0573],
  marseille: [43.2965, 5.3698],
  lyon: [45.764, 4.8357],
  bordeaux: [44.8378, -0.5792],
  toulouse: [43.6047, 1.4442],
  strasbourg: [48.5734, 7.7521],
  nantes: [47.2184, -1.5536],
  rennes: [48.1173, -1.6778],
  nice: [43.7102, 7.262],
  gueret: [46.1706, 1.8722],
  limoges: [45.8336, 1.2611],
  clermont: [45.7772, 3.087],
  lourdes: [43.0983, -0.0455],
} satisfies Record<string, LatLng>

type MentionSpeciale = { pos: LatLng; rayon: number; texte: string }

// Mentions spéciales du service (easter eggs), rayon en km
export const MENTIONS_SPECIALES: MentionSpeciale[] = [
  { pos: VILLES.paris, rayon: 25, texte: "Vous êtes à Paris, soit l'exact opposé du vide. Statistiquement, quelqu'un est collé à vous en ce moment même." },
  { pos: VILLES.lille, rayon: 15, texte: "Vous êtes à Lille. Aucun vide à signaler, mais il pleut probablement, ce qui procure une certaine forme de solitude." },
  { pos: VILLES.marseille, rayon: 18, texte: "Vous êtes à Marseille. Le vide ? Jamais entendu parler. Ici, c'est le centre du monde, et le service ne souhaite pas polémiquer." },
  { pos: VILLES.lyon, rayon: 15, texte: "Vous êtes à Lyon. Pas dans le vide, mais probablement dans un bouchon — au choix : circulation ou restaurant." },
  { pos: VILLES.bordeaux, rayon: 15, texte: "Vous êtes à Bordeaux. Vous n'êtes pas dans le vide, et le service vous rappelle qu'un verre ne devrait jamais l'être non plus." },
  { pos: VILLES.toulouse, rayon: 15, texte: "Vous êtes à Toulouse. Pas dans le vide… quoique : c'est la seule ville de France dont le métier est d'envoyer des choses dedans." },
  { pos: VILLES.strasbourg, rayon: 12, texte: "Vous êtes à Strasbourg, très loin du vide français. En revanche l'Allemagne est à deux pas, restez naturel." },
  { pos: VILLES.nantes, rayon: 15, texte: "Vous êtes à Nantes. Ni dans le vide, ni en Bretagne. Le service vous laisse gérer ce deuxième point." },
  { pos: VILLES.rennes, rayon: 12, texte: "Vous êtes à Rennes. La Bretagne a refusé d'être incluse dans la diagonale, comme dans à peu près tout le reste." },
  { pos: VILLES.nice, rayon: 15, texte: "Vous êtes à Nice. Le seul vide constaté ici est celui de votre compte en banque après la terrasse." },
  { pos: [42.15, 9.05], rayon: 130, texte: "L'île relève d'un régime de vide autonome, que le service continental n'est pas habilité à commenter." },
  { pos: [43.7384, 7.4246], rayon: 4, texte: "Vous êtes à Monaco. Techniquement hors du territoire, mais le service a renoncé à redessiner la carte pour deux kilomètres carrés." },
  { pos: [48.46, -5.09], rayon: 12, texte: "Vous êtes à Ouessant. Le vide continental s'arrête à la côte ; le service reconnaît ici une forme de vide plus ancienne, et mieux ventée." },
  { pos: VILLES.gueret, rayon: 30, texte: "Vous êtes dans la Creuse : le cœur battant (doucement) de la diagonale. Respect." },
  { pos: VILLES.limoges, rayon: 15, texte: "Vous êtes à Limoges : dans le vide, certes, mais avec de la porcelaine. C'est le vide premium." },
  { pos: VILLES.clermont, rayon: 12, texte: "Vous êtes à Clermont-Ferrand : dans le vide sur le papier, mais Michelin veille sur vous." },
  { pos: VILLES.lourdes, rayon: 10, texte: "Vous êtes à Lourdes. Ici les miracles existent : c'est le seul point du vide où l'on fait la queue." },
  { pos: [44.4497, 1.4402], rayon: 25, texte: "Vous êtes dans le Lot. C'est officiellement le vide, mais le plus joli, ne le répétez pas trop." },
]

/* ---------- Projection équirectangulaire vers le SVG ---------- */

export const VB = { w: 500, h: 480, pad: 18 }

// Le cadre couvre le territoire entier, Corse comprise : une carte officielle
// qui coupe la Corse n'est pas une carte officielle.
const CADRE = [...FRANCE, ...CORSE]
const lats = CADRE.map((p) => p[0])
const lngs = CADRE.map((p) => p[1])
const latMin = Math.min(...lats)
const latMax = Math.max(...lats)
const lngMin = Math.min(...lngs)
const lngMax = Math.max(...lngs)
const cosMid = Math.cos(((latMin + latMax) / 2) * Math.PI / 180)
const scale = Math.min(
  (VB.w - 2 * VB.pad) / ((lngMax - lngMin) * cosMid),
  (VB.h - 2 * VB.pad) / (latMax - latMin)
)

// Emprise géographique du cadre, pour borner le curseur clavier de la carte
export const CADRE_GEO = { latMin, latMax, lngMin, lngMax }

export function proj(lat: number, lng: number) {
  return {
    x: VB.pad + (lng - lngMin) * cosMid * scale,
    y: VB.pad + (latMax - lat) * scale,
  }
}

export function inverse(x: number, y: number) {
  return {
    lng: (x - VB.pad) / (cosMid * scale) + lngMin,
    lat: latMax - (y - VB.pad) / scale,
  }
}

export function toPath(pts: LatLng[]) {
  return (
    pts
      .map((p, i) => {
        const q = proj(p[0], p[1])
        return (i ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1)
      })
      .join(" ") + " Z"
  )
}

// Graticule : degrés entiers couverts par la carte, pré-projetés
export const GRATICULE = {
  meridiens: plage(lngMin, lngMax).map((lng) => ({ deg: lng, x: proj(latMax, lng).x })),
  paralleles: plage(latMin, latMax).map((lat) => ({ deg: lat, y: proj(lat, lngMin).y })),
}

function plage(min: number, max: number) {
  const degres: number[] = []
  for (let d = Math.ceil(min); d <= Math.floor(max); d++) degres.push(d)
  return degres
}

/* ---------- Géométrie ---------- */

const KM_PAR_DEGRE = 111.32 // km par degré de latitude

export function dansPolygone(lat: number, lng: number, poly: LatLng[]) {
  let dedans = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i]
    const [yj, xj] = poly[j]
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      dedans = !dedans
    }
  }
  return dedans
}

// Distance (km) d'un point au bord du polygone, approximation équirectangulaire
export function distanceAuBord(lat: number, lng: number, poly: LatLng[]) {
  const cx = Math.cos((lat * Math.PI) / 180)
  function distSeg(p: LatLng, a: LatLng, b: LatLng) {
    const ax = a[1] * cx, ay = a[0], bx = b[1] * cx, by = b[0]
    const px = p[1] * cx, py = p[0]
    const dx = bx - ax, dy = by - ay
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    const ex = ax + t * dx - px
    const ey = ay + t * dy - py
    return Math.sqrt(ex * ex + ey * ey) * KM_PAR_DEGRE
  }
  let min = Infinity
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    min = Math.min(min, distSeg([lat, lng], poly[i], poly[j]))
  }
  return min
}

export function distKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const cx = Math.cos((((lat1 + lat2) / 2) * Math.PI) / 180)
  const dx = (lng2 - lng1) * cx
  const dy = lat2 - lat1
  return Math.sqrt(dx * dx + dy * dy) * KM_PAR_DEGRE
}

export function trouverMentionSpeciale(lat: number, lng: number) {
  let meilleure: string | null = null
  let meilleureDist = Infinity
  for (const { pos, rayon, texte } of MENTIONS_SPECIALES) {
    const d = distKm(lat, lng, pos[0], pos[1])
    if (d <= rayon && d < meilleureDist) {
      meilleure = texte
      meilleureDist = d
    }
  }
  return meilleure
}

/* ---------- Coordonnées saisies ou partagées ---------- */

// Accepte "45.83, 1.26", "45,83 1,26", "45.83;1.26", "45.83/1.26"…
export function lireCoordonnees(texte: string) {
  const m = texte.trim().match(/^(-?\d{1,2}([.,]\d+)?)[\s;,/|]+(-?\d{1,3}([.,]\d+)?)$/)
  if (!m) return null
  const lat = parseFloat(m[1].replace(",", "."))
  const lng = parseFloat(m[3].replace(",", "."))
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null
  return { lat, lng }
}

// Valeur du paramètre d'URL ?pos= (format canonique du lien de verdict).
// Deux décimales, soit environ 1 km : la commune suffit à rendre le verdict,
// l'adresse du domicile n'a rien à faire dans une conversation de groupe.
export function positionEnParam(lat: number, lng: number) {
  return `${lat.toFixed(2)},${lng.toFixed(2)}`
}

/* ---------- Verdict ---------- */

export type StatutVerdict = "dans-le-vide" | "hors-du-vide" | "vide-insulaire" | "hors-france"

export type Verdict = {
  lat: number
  lng: number
  origine: string
  statut: StatutVerdict
  distanceBord: number
  mentionSpeciale: string | null
  numeroDossier: string
  date: Date
}

export function rendreVerdict(lat: number, lng: number, origine: string): Verdict {
  const statut: StatutVerdict = dansPolygone(lat, lng, CORSE)
    ? "vide-insulaire"
    : !dansPolygone(lat, lng, FRANCE)
      ? "hors-france"
      : dansPolygone(lat, lng, DIAGONALE)
        ? "dans-le-vide"
        : "hors-du-vide"
  return {
    lat,
    lng,
    origine,
    statut,
    distanceBord: distanceAuBord(lat, lng, DIAGONALE),
    mentionSpeciale: trouverMentionSpeciale(lat, lng),
    numeroDossier: numeroDossier(lat, lng),
    date: new Date(),
  }
}

// Lien partageable du verdict, indépendant de la barre d'adresse
export function lienDuVerdict(v: Verdict) {
  const url = new URL(window.location.href)
  url.searchParams.set("pos", positionEnParam(v.lat, v.lng))
  return url.toString()
}

// Numéro de dossier absurde mais déterministe pour une même position : le
// millésime vient de la position, pas de l'horloge, sinon la référence d'un
// lien partagé changerait au 1er janvier. Le service instruit depuis 1947.
function numeroDossier(lat: number, lng: number) {
  const h = Math.abs(Math.round(lat * 7919 + lng * 104729)) % 100000
  return `${1947 + (h % 79)}-VIDE-${String(h).padStart(5, "0")}`
}

/* ---------- Formats ---------- */

export function formatCoords(lat: number, lng: number) {
  return `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`
}

export function formatDate(d: Date) {
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })
}
