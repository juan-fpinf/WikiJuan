import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://juan-fpinf.github.io',
  base: '/aula-virtual',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title: 'Aula Virtual',
      defaultLocale: 'es',
      customCss: [
        'katex/dist/katex.min.css',
        './src/styles/paper-dark.css',
      ],
      sidebar: [
        {
          label: 'HTML',
          items: [
            { label: 'Introducción a HTML', link: '/1.html/1.1.introduccion_HTML/' },
          ],
        },
        {
          label: 'CSS',
          items: [
            { label: 'Introducción a CSS', link: '/2.css/2.1.introduccion_CSS/' },
          ],
        },
        {
          label: 'XML',
          items: [
            { label: '1. XML', link: '/3.xml/3.1.introduccion_XML/' },
            { label: '2. DTD', link: '/3.xml/tutorial-dtd/' },
            { label: '3. XPath', link: '/3.xml/xpath/' },
            { label: '4. XSD', link: '/3.xml/xsd/' },
          ],
        },
      ],
    }),
  ],
});