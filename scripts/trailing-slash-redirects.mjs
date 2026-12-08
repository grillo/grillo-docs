// Pages are built as page.html (build.format 'preserve'), and GitHub Pages serves /page but
// answers /page/ with a 404. Links with a trailing slash are common (newsletters, email clients),
// so write a small page/index.html next to each page that sends the reader on to /page.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} dir @returns {string[]} */
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/** @param {string} url @param {string} canonical */
const stub = (url, canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0;url=${url}">
<script>location.replace('${url}' + location.search + location.hash)</script>
</head>
<body><a href="${url}">${canonical}</a></body>
</html>
`;

/**
 * @param {string} dist the build output directory
 * @param {string} site the site origin, for canonical links
 * @returns {number} how many redirects were written
 */
export function writeSlashRedirects(dist, site) {
  let written = 0;
  for (const file of htmlFiles(dist)) {
    const page = relative(dist, file).split(sep).join('/').replace(/\.html$/, '');
    if (page === '404' || page === 'index' || page.endsWith('/index')) continue;
    const target = join(dist, page, 'index.html');
    if (existsSync(target)) continue;
    mkdirSync(join(dist, page), { recursive: true });
    writeFileSync(target, stub(`/${page}`, `${site.replace(/\/$/, '')}/${page}`));
    written++;
  }
  return written;
}

/** @param {string} site @returns {import('astro').AstroIntegration} */
export default function trailingSlashRedirects(site) {
  return {
    name: 'trailing-slash-redirects',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const count = writeSlashRedirects(fileURLToPath(dir), site);
        logger.info(`wrote ${count} trailing-slash redirects`);
      },
    },
  };
}
