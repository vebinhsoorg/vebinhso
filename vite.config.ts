import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

// Keep the existing SSR error wrapper and MCP route generation while moving
// the deployment adapter from Cloudflare/Lovable to Nitro on Vercel.
const stripTsdSourceFrom3D = {
  name: "strip-tsd-source-3d",
  enforce: "pre" as const,
  transform(code: string, id: string) {
    if (!/\.[jt]sx(\?|$)/.test(id) || !code.includes("data-tsd-source")) return null;
    if (!/@react-three|\/src\/game\//.test(code + id)) return null;
    return { code: code.replace(/ data-tsd-source="[^"]*"/g, ""), map: null };
  },
};

export default defineConfig({
  plugins: [
    tanstackStart({
      server: { entry: "server" },
    }),
    nitro(),
    viteReact(),
    tailwindcss(),
    tsConfigPaths(),
    mcpPlugin(),
    stripTsdSourceFrom3D,
  ],
});
