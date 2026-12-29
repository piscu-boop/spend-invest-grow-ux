import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { JOBS } from './src/data/jobs';

/**
 * GitHub Pages responde 404 en las rutas de React que no existen como archivo.
 * La página igual abre (docs/404.html), pero Google no la indexa y LinkedIn
 * puede no armar la vista previa. Esto genera, a partir de index.html, un
 * archivo por cada link de Careers con su propio título y descripción.
 */

const SITE = 'https://uxcapital.la';

const PAGES = [
  {
    path: 'careers',
    title: 'Careers — UX Capital',
    description: 'Construí con nosotros el estándar para invertir comprando. Mirá los puestos abiertos o dejanos tu perfil.',
  },
  ...JOBS.map((job) => ({
    path: `careers/${job.slug}`,
    title: `${job.es.title} — UX Capital`,
    description: job.es.summary,
  })),
];

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Falla la compilación si index.html cambió y la etiqueta ya no está. */
function replaceTag(html: string, tag: RegExp, value: string): string {
  if (!tag.test(html)) throw new Error(`careers-pages: falta ${tag} en index.html`);
  return html.replace(tag, (_, before: string, after: string) => before + escapeHtml(value) + after);
}

function renderPage(html: string, { path, title, description }: (typeof PAGES)[number]): string {
  const url = `${SITE}/${path}`;
  const tags: [RegExp, string][] = [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, title],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta name="twitter:title" content=")[^"]*(")/, title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, description],
  ];
  return tags.reduce((result, [tag, value]) => replaceTag(result, tag, value), html);
}

export function careersPages(): Plugin {
  let outDir = '';
  return {
    name: 'careers-pages',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') throw new Error('careers-pages: no se generó index.html');
        for (const page of PAGES) {
          this.emitFile({ type: 'asset', fileName: `${page.path}.html`, source: renderPage(String(index.source), page) });
        }
        // docs/ no se vacía al compilar: sin esto quedarían las páginas de puestos cerrados.
        rmSync(resolve(outDir, 'careers'), { recursive: true, force: true });
      },
    },
  };
}
