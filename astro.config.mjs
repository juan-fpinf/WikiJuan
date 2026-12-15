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
      logo: {
        src: "./src/assets/iconos/WikiFP.png",
        alt: "WikiFP",
      },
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
          label: "Visual Studio Code",
          items: [
            { label: "Introducción", slug: "herramientas/vscode" },
            { slug: "herramientas/vscode/1_instalacion_vscode" },
            { slug: "herramientas/vscode/2_instalacion-extensiones" },
            { slug: "herramientas/vscode/3_crear_proyecto_vscode" },
          ],
        },
        {
          label: "Git y GitHub",
          items: [
            { label: "Introducción", slug: "herramientas/git-y-github" },
            {
              label: "Git",
              items: [
                { label: "Instalación de Git", slug: "herramientas/git-y-github/1-git/1-instalacion-git" },
                { label: "Configuración de identidad", slug: "herramientas/git-y-github/1-git/2-configuracion-identidad" },
              ],
            },
            {
              label: "GitHub",
              items: [
                { label: "Crear una cuenta", slug: "herramientas/git-y-github/2-github/1-crear-cuenta" },
                { label: "Crear un repositorio", slug: "herramientas/git-y-github/2-github/2-crear-repositorio" },
                { label: "GitHub Desktop (opcional)", slug: "herramientas/git-y-github/2-github/3-github-desktop" },
                { label: "Vincular un proyecto", slug: "herramientas/git-y-github/2-github/4-vincular-proyecto" },
                { label: "Descargar un repositorio", slug: "herramientas/git-y-github/2-github/5-descargar-repositorio" },
                { label: "Esquemas de repositorios", slug: "herramientas/git-y-github/2-github/6-esquemas-repositorio" },
              ],
            },
            {
              label: "Conceptos básicos",
              items: [
                { label: "Conceptos básicos de Git", slug: "herramientas/git-y-github/3-conceptos-basicos/3-conceptos-basicos" },
                { label: "El archivo .gitignore", slug: "herramientas/git-y-github/3-conceptos-basicos/gitignore" },
                { label: "Git pull", slug: "herramientas/git-y-github/3-conceptos-basicos/pull" },
                { label: "Git push", slug: "herramientas/git-y-github/3-conceptos-basicos/push" },
              ],
            },
            { label: "Ejercicios", slug: "herramientas/git-y-github/ejercicios-github" },
            { label: "Ejercicios resueltos", slug: "herramientas/git-y-github/ejercicios-github-resueltos" },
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
          items: [
            { label: "Introducción a otras herramientas", slug: "herramientas/otros" },
            { label: "Suites ofimáticas", slug: "herramientas/otros/suites-ofimaticas" },
            { label: "Editores de texto", slug: "herramientas/otros/editores-texto" },
            { label: "Navegadores web", slug: "herramientas/otros/navegadores" },
            { label: "Compresores de archivos", slug: "herramientas/otros/compresores" },
            { label: "Multimedia y audio", slug: "herramientas/otros/multimedia" },
            { label: "Edición de imágenes", slug: "herramientas/otros/imagen" },
          ],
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