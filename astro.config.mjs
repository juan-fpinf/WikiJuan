import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: "https://juan-fpinf.github.io",
  base: "/temario-virtual-LLMM",
  markdown: unified({
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  }),
  integrations: [
    starlight({
      title: "Temario Virtual LLMM",
      defaultLocale: "es",

      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
      },
      
      customCss: ["katex/dist/katex.min.css", "./src/styles/paper-dark.css"],
      sidebar: [
        {
          label: "1. HTML",
          items: [{ autogenerate: { directory: "1-html" } }],
        },
        {
          label: "2. CSS",
          items: [{ autogenerate: { directory: "2-css" } }],
        },
        {
          label: "3. XML",
          items: [{ autogenerate: { directory: "3-xml" } }],
        },
      ],
    }),
  ],
});
