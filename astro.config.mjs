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
          label: "Introducción a los Lenguajes de Marcas",
          items: [{ autogenerate: { directory: "0-llmm" } }],
        },

        {
          label: "XML",
          items: [{ autogenerate: { directory: "1-xml" } }],
        },

        {
          label: "HTML",
          items: [{ autogenerate: { directory: "2-html" } }],
        },
        {
          label: "XHTML",
          items: [{ autogenerate: { directory: "3-xhtml" } }],
        },
        {
          label: "SVG",
          items: [{ autogenerate: { directory: "4-svg" } }],
        },

        {
          label: "CSS",
          items: [{ autogenerate: { directory: "5-css" } }],
        },

        {
          label: "DTD",
          items: [{ autogenerate: { directory: "6-dtd" } }],
        },

        {
          label: "XPath",
          items: [{ autogenerate: { directory: "7-xpath" } }],
        },
      ],
    }),
  ],
});
