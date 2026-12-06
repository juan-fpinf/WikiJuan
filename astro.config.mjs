import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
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
          label: 'XML y otros formatos',
          items: [
            { label: 'Tutorial DTD', link: '/xml/tutorial-dtd/' },
          ],
        },
      ],
    }),
  ],
});