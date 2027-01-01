// @lovable.dev/vite-tanstack-config provides TanStack Start, React, Tailwind,
// tsconfig paths, Nitro, VITE_* injection, aliases, and Lovable diagnostics.
// On Vercel, use Nitro's Vercel preset and do not load the Lovable MCP Vite
// generator: the committed TanStack MCP route files are the runtime handlers.
// Keeping the generator enabled in Lovable preserves automatic route generation.

const isVercel = !!process.env.VERCEL;
const mcpPlugins = isVercel
  ? []
  : [(await import("@lovable.dev/mcp-js/stacks/tanstack/vite")).mcpPlugin()];

// Dev-only source tags break React Three Fiber (it treats "data-*" props as
// nested object paths), so strip them from any module that renders 3D scenes.
const stripTsdSourceFrom3D = {
  name: "strip-tsd-source-3d",
  enforce: "pre" as const,
  transform(code: string, id: string) {
    if (!/\\.[jt]sx(\\?|$)/.test(id) || !code.includes("data-tsd-source")) return null;
    if (!/@react-three|\\/src\\/game\\//.test(code + id)) return null;
    return { code: code.replace(/ data-tsd-source="[^"]*"/g, ""), map: null };
  },
};

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // Lovable keeps its existing default target; Vercel builds as Vercel Functions.
  nitro: isVercel ? { preset: "vercel" } : undefined,
  vite: {
    plugins: [...mcpPlugins, stripTsdSourceFrom3D],
  },
});
