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
          label: "Python",
          items: [
            { label: "1. Instalación", slug: "herramientas/python/1-instalacion" },
            { label: "2. Extensiones de VS Code", slug: "herramientas/python/2-extensiones-vscode" },
            { label: "3. Entorno virtual y proyecto", slug: "herramientas/python/3-crear-entorno" },
            { label: "4. Bibliotecas", slug: "herramientas/python/4-bibliotecas" },
            { label: "5. Estructura de un archivo .py", slug: "herramientas/python/5-estructura" },
            { label: "6. Sintaxis", slug: "herramientas/python/6-sintaxis" },
            { label: "7. Ejercicios", slug: "herramientas/python/7-ejercicios" },
            { label: "8. Soluciones", slug: "herramientas/python/8-soluciones" },
            { label: "9. Tabla resumen", slug: "herramientas/python/9-tabla-resumen" },
          ],
        },
        {
          label: "Otras herramientas",
          items: [
            { label: "Introducción a otras herramientas", slug: "herramientas/otras_herramientas" },
            { label: "Sistemas operativos libres", slug: "herramientas/otras_herramientas/0_sistemas_operativos" },
            { label: "Suites ofimáticas", slug: "herramientas/otras_herramientas/suites-ofimaticas" },
            { label: "Editores de texto", slug: "herramientas/otras_herramientas/editores-texto" },
            { label: "Navegadores web", slug: "herramientas/otras_herramientas/navegadores" },
            { label: "Compresores de archivos", slug: "herramientas/otras_herramientas/compresores" },
            { label: "Multimedia y audio", slug: "herramientas/otras_herramientas/multimedia" },
            { label: "Edición de imágenes", slug: "herramientas/otras_herramientas/imagen" },
          ],
        },
        {
          label: "Lenguajes de marcas",
          items: [
            { label: "Presentación del módulo", slug: "fpsuperior/lmsgi/1_presentacion_lmsgi" },
            { label: "Temporalización", slug: "fpsuperior/lmsgi/2_temporalizacion_lmsgi" },
            {
              label: "Introducción a los Lenguajes de Marcas",
              items: [{ autogenerate: { directory: "fpsuperior/lmsgi/introduccion_lmsgi" } }],
            },
            { label: "Áreas del módulo", slug: "fpsuperior/lmsgi" },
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
            { label: "Presentación del módulo", slug: "fpsuperior/dasp/1_presentacion_dasp" },
            { label: "Temporalización", slug: "fpsuperior/dasp/2_temporalizacion_dasp" },
            {
              label: "Introducción a la digitalización",
              items: [{ autogenerate: { directory: "fpsuperior/dasp/introduccion_dasp" } }],
            },
            { label: "Áreas del módulo", slug: "fpsuperior/dasp" },
          ],
        },
        {
          label: "Análisis de datos con Python",
          items: [
            { label: "Presentación del módulo", slug: "curs-esp/adp/1_presentacion_adp" },
            { label: "Temporalización", slug: "curs-esp/adp/2_temporalizacion_adp" },
            {
              label: "Introducción a Python",
              items: [{ autogenerate: { directory: "curs-esp/adp/introduccion_adp" } }],
            },
            { label: "Áreas del módulo", slug: "curs-esp/adp" },
            {
              label: "pathlib",
              items: [{ autogenerate: { directory: "curs-esp/adp/1_pathlib" } }],
            },
          ],
        },
        {
          label: "Sistemas de Big Data",
          items: [
            { label: "Presentación del módulo", slug: "curs-esp/sbd/1_presentacion_sbd" },
            { label: "Temporalización", slug: "curs-esp/sbd/2_temporalizacion_sbd" },
            {
              label: "Introducción a Big Data",
              items: [{ autogenerate: { directory: "curs-esp/sbd/introduccion_sbd" } }],
            },
            { label: "Áreas del módulo", slug: "curs-esp/sbd" },
          ],
        },
      ],
    }),
  ],
});