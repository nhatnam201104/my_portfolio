import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * The app is served under this sub path in production
 * (e.g. https://dnnamtech.site/porfolio). Change it here only —
 * app code reads it back via import.meta.env.BASE_URL.
 */
const BASE_PATH = "/portfolio";

export default defineConfig({
  base: `${BASE_PATH}/`,
  plugins: [
    remix({
      basename: `${BASE_PATH}/`,
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_lazyRouteDiscovery: true,
      },
    }),
    tsconfigPaths(),
  ],
});
