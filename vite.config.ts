import { defineConfig } from "vite";

export default defineConfig({
  oxc: {
    jsx: {
      runtime: "classic",
      pragma: "Reakt.createElement",
      pragmaFrag: "Reakt.Fragment",
    },
  },
});
