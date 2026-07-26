import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

/*
 * Les polices sont importées depuis la feuille de style : le navigateur ne les
 * découvre donc qu'après avoir téléchargé et analysé ~50 ko de CSS, soit deux
 * allers-retours avant la première requête de police, et un FOUT garanti. Les
 * deux sous-ensembles latins réellement utilisés par le site sont préchargés
 * ici, une fois leurs noms hachés connus.
 */
function prechargerPolices(): Plugin {
  const requises = [/archivo-latin-wght-normal.*\.woff2$/, /courier-prime-latin-400-normal.*\.woff2$/]
  return {
    name: "precharger-polices",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const fichiers = Object.keys(ctx.bundle ?? {}).filter((f) =>
          requises.some((re) => re.test(f))
        )
        return {
          html,
          tags: fichiers.map((fichier) => ({
            tag: "link",
            injectTo: "head-prepend" as const,
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: `/${fichier}`,
              crossorigin: "",
            },
          })),
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), prechargerPolices()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
