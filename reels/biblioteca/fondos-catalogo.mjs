// Vuelca la ficha de todos los fondos de la biblioteca a biblioteca/fondos-catalogo.json, para que
// pipeline/fondos.py pueda sugerirlos y controlarlos sin leer TypeScript.  Uso: node biblioteca/fondos-catalogo.mjs
import { build } from 'esbuild';
import fs from 'fs'; import path from 'path'; import os from 'os';
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tmp = path.join(os.tmpdir(), `fondos-cat-${process.pid}`); fs.mkdirSync(tmp, { recursive: true });
const entrada = path.join(tmp, 'e.tsx'), salida = path.join(tmp, 'e.mjs');
fs.writeFileSync(entrada, `import { FONDOS } from '${RAIZ}/src/biblioteca/fondos';\nimport { esOscuro, DE_SIEMPRE } from '${RAIZ}/src/biblioteca/fondos-meta';\n` +
  `export const cat = Object.fromEntries(Object.entries(FONDOS).map(([k, F]) => [k, { nombre: F.nombre, claves: F.claves, emocion: F.emocion, funcion: F.funcion, registro: F.registro, contrasta: F.contrasta || '', oscuro: esOscuro(k), de_siempre: DE_SIEMPRE.includes(k) }]));`);
await build({ entryPoints: [entrada], outfile: salida, bundle: true, format: 'esm', platform: 'node', jsx: 'automatic', logLevel: 'error', nodePaths: [path.join(RAIZ, 'node_modules')] });
const { cat } = await import(salida);
fs.writeFileSync(path.join(RAIZ, 'biblioteca/fondos-catalogo.json'), JSON.stringify(cat, null, 1) + '\n');
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`fondos-catalogo.json: ${Object.keys(cat).length} fondos (${Object.values(cat).filter((c) => c.oscuro).length} oscuros)`);
