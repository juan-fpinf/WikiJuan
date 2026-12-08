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
      title: "Temario Virtual",
      defaultLocale: "es",

      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
        Sidebar: "./src/components/Sidebar.astro",
      },

      customCss: ["katex/dist/katex.min.css", "./src/styles/paper-dark.css"],
      sidebar: [
        {
          label: "Lenguajes de marcas",
          items: [
            { label: "Áreas del módulo", slug: "lenguajes-marcas" },
            {
              label: "Introducción a los Lenguajes de Marcas",
              items: [{ autogenerate: { directory: "lenguajes-marcas/0-llmm" } }],
            },
            {
              label: "XML",
              items: [{ autogenerate: { directory: "lenguajes-marcas/1-xml" } }],
            },
            {
              label: "HTML",
              items: [{ autogenerate: { directory: "lenguajes-marcas/2-html" } }],
            },
            {
              label: "XHTML",
              items: [{ autogenerate: { directory: "lenguajes-marcas/3-xhtml" } }],
            },
            {
              label: "SVG",
              items: [{ autogenerate: { directory: "lenguajes-marcas/4-svg" } }],
            },
            {
              label: "CSS",
              items: [{ autogenerate: { directory: "lenguajes-marcas/5-css" } }],
            },
            {
              label: "DTD",
              items: [{ autogenerate: { directory: "lenguajes-marcas/6-dtd" } }],
            },
            {
              label: "XPath",
              items: [{ autogenerate: { directory: "lenguajes-marcas/7-xpath" } }],
            },
          ],
        },
        {
          label: "Análisis de datos con Python",
          items: [
            { label: "Áreas del módulo", slug: "analisis-datos-python" },
            {
              label: "1. Fundamentos de Python",
              items: [{ autogenerate: { directory: "analisis-datos-python/0-fundamentos-python" } }],
            },

          ],
        },
      ],
    }),
  ],
});