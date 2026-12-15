import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Cloudflare Pages build config. The default vite.config.ts stays
// Netlify-flavoured (used by `vite build` and netlify.toml); this file
// builds the same app as a static SPA for Cloudflare Pages. The app has no
// server functions (all data is fixtures + localStorage), so nothing is lost
// by serving it statically — the router takes over in the browser from the
// `_shell.html` this build writes. Build with:
//   vite build --config vite.config.cloudflare.ts
//
// NOTE (2026-11-26): do NOT add a `_redirects` catch-all `/* /_shell.html 200`
// here. Cloudflare Pages redirects any `.html` URL to its extension-less
// counterpart, so `/_shell.html` 308s to `/_shell`, which the catch-all
// rewrites to `/_shell.html` again — an infinite redirect loop
// (softground.pages.dev, ERR_TOO_MANY_REDIRECTS, confirmed 2026-11-26).
// Instead, `build:cloudflare` copies the shell to `index.html` only, with
// no `_redirects` file and NO top-level `404.html`. Per Cloudflare's
// Serving Pages docs, when Pages cannot find a static asset or a custom
// `404.html` it falls back to the root `index.html` and returns 200, which
// lets the SPA handle deep links like `/today` with a clean status. A
// top-level `404.html` disables that fallback: deep links still render the
// shell but return HTTP 404 (the setup from 2026-11-27 to 2026-12-14).
// Trade-off: a genuinely missing file also returns the shell with 200
// instead of a 404; that is the documented SPA behavior.
const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({ spa: { enabled: true } }),
    viteReact(),
  ],
});

export default config;
