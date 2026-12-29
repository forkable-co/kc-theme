import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            // Produces a theme named "forkable"; set `loginTheme=forkable` on the
            // realm (or the realm default) to use it. Account/admin stay default.
            themeName: "forkable",
            accountThemeImplementation: "none"
        })
    ]
});
