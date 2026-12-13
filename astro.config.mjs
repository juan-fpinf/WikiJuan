import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: "https://juan-fpinf.github.io",
  base: "/WikiJuan",
  markdown: unified({
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  }),
  integrations: [
    starlight({
      title: "WikiJuan",
      favicon: "/WikiFP.png",
      locales: {
        root: {
          label: "Español",
          lang: "es",
        },
      },

      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
        Sidebar: "./src/components/Sidebar.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
      },

      customCss: ["katex/dist/katex.min.css", "./src/styles/paper-dark.css"],
      sidebar: [
        {
          label: "GitHub",
          items: [
            { label: "Introducción", slug: "herramientas/github" },
            {
              label: "Instalación",
              items: [{ autogenerate: { directory: "herramientas/github/0-instalacion-github" } }],
            },
            {
              label: "Iniciación",
              items: [{ autogenerate: { directory: "herramientas/github/1-iniciacion" } }],
            },
            {
              label: "Trabajando con GitHub",
              items: [{ autogenerate: { directory: "herramientas/github/2-trabajando" } }],
            },
          ],
        },
        {
          label: "Visual Studio Code",
          items: [
            { label: "Introducción", slug: "herramientas/vscode" },
            {
              label: "Instalación",
              items: [{ autogenerate: { directory: "herramientas/vscode/0-instalacion-vscode" } }],
            },
          ],
        },
        {
          label: "Docker",
          items: [
            { label: "Introducción", slug: "herramientas/docker" },
            {
              label: "Instalación",
              items: [{ autogenerate: { directory: "herramientas/docker/0-instalacion-docker" } }],
            },
          ],
        },
        {
          label: "OBS Studio",
          items: [
            { label: "Introducción", slug: "herramientas/osbstudio" },
            {
              label: "Instalación",
              items: [{ autogenerate: { directory: "herramientas/osbstudio/0-instalacion-obsstudio" } }],
            },
          ],
        },
        {
          label: "Otras herramientas",
          items: [{ label: "Introducción", slug: "herramientas/otros" }],
        },
        {
          label: "Lenguajes de marcas",
          items: [
            { label: "Presentación del módulo", slug: "fpsuperior/lmsgi" },
            { label: "Temporalización", slug: "fpsuperior/lmsgi/temporalizacion" },
            {
              label: "Introducción a los Lenguajes de Marcas",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/0-introduccion" } }],
            },
            { label: "Áreas del módulo", slug: "fpsuperior/lmsgi/areas" },
            {
              label: "XML",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/1-xml" } }],
            },
            {
              label: "DTD",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/2-dtd" } }],
            },
            {
              label: "CSS",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/3-css" } }],
            },
            {
              label: "HTML",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/4-html" } }],
            },
            {
              label: "XHTML",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/5-xhtml" } }],
            },
            {
              label: "SVG",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/6-svg" } }],
            },
            {
              label: "XPath",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/7-xpath" } }],
            },
          ],
        },
        {
          label: "Digitalización aplicada a los sectores productivos",
          items: [
            { label: "Presentación del módulo", slug: "fpsuperior/dasp" },
            {
              label: "Fundamentos del módulo",
              items: [{ autogenerate: { directory: "fpsuperior/dasp/0-fundamentos" } }],
            },
            {
              label: "Áreas del módulo",
              items: [{ autogenerate: { directory: "fpsuperior/dasp/1-areas" } }],
            },
          ],
        },
        {
          label: "Análisis de datos con Python",
          items: [
            { label: "Presentación del módulo", slug: "curs-esp/adp" },
            {
              label: "Fundamentos básicos",
              items: [{ autogenerate: { directory: "curs-esp/adp/0-fundamentos-python" } }],
            },
            { label: "Áreas del módulo", slug: "curs-esp/adp/areas-adp" },
            {
              label: "Python",
              items: [{ autogenerate: { directory: "curs-esp/adp/1-python" } }],
            },
            {
              label: "pathlib",
              items: [{ autogenerate: { directory: "curs-esp/adp/2-pathlib" } }],
            },
          ],
        },
        {
          label: "Sistemas de Big Data",
          items: [
            { label: "Presentación del módulo", slug: "curs-esp/sbd" },
            {
              label: "Fundamentos del módulo",
              items: [{ autogenerate: { directory: "curs-esp/sbd/0-fundamentos" } }],
            },
            {
              label: "Áreas del módulo",
              items: [{ autogenerate: { directory: "curs-esp/sbd/1-areas" } }],
            },
          ],
        },
      ],
    }),
  ],
});