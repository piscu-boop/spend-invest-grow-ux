import { readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { PAGES, type PageInfo } from './src/data/pages';

/**
 * GitHub Pages responde 404 en las rutas de React que no existen como archivo.
 * La página igual abre (docs/404.html), pero Google no la indexa y LinkedIn
 * puede no armar la vista previa. Esto genera, a partir de index.html, un
 * archivo por página con su propio título y descripción.
 */

const SITE = 'https://uxcapital.la';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Falla la compilación si index.html cambió y la etiqueta ya no está. */
function replaceTag(html: string, tag: RegExp, value: string): string {
  if (!tag.test(html)) throw new Error(`static-pages: falta ${tag} en index.html`);
  return html.replace(tag, (_, before: string, after: string) => before + escapeHtml(value) + after);
}

function renderPage(html: string, { path, title, description, canonical }: PageInfo): string {
  const url = SITE + (canonical ?? path);
  const tags: [RegExp, string][] = [
    [/(<title>)[^<]*(<\/title>)/, title.es],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, title.es],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta name="twitter:title" content=")[^"]*(")/, title.es],
    [/(<meta name="twitter:description" content=")[^"]*(")/, description],
  ];
  return tags.reduce((result, [tag, value]) => replaceTag(result, tag, value), html);
}

/** Falla la compilación si una ruta de App.tsx no está en src/data/pages.ts. */
function checkRoutes(root: string): void {
  const app = readFileSync(resolve(root, 'src/App.tsx'), 'utf8');
  const routes = [...app.matchAll(/<Route path="(\/[^":]*)"/g)].map((match) => match[1]);
  const missing = routes.filter((route) => !PAGES.some((page) => page.path === route));
  if (missing.length) throw new Error(`static-pages: agregá a src/data/pages.ts: ${missing.join(', ')}`);
}

export function staticPages(): Plugin {
  let root = '';
  let outDir = '';
  return {
    name: 'static-pages',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
    },
    buildStart() {
      checkRoutes(root);
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') throw new Error('static-pages: no se generó index.html');
        for (const page of PAGES) {
          if (page.path === '/') continue;
          this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source: renderPage(String(index.source), page) });
        }
        // docs/ no se vacía al compilar: sin esto quedarían las páginas de puestos cerrados.
        rmSync(resolve(outDir, 'careers'), { recursive: true, force: true });
      },
    },
  };
}
