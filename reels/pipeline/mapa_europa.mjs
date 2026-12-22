// Genera src/explicador/data/europa.json (fronteras proyectadas + capitales). Uso: npm i world-atlas en una carpeta temporal y node pipeline/mapa_europa.mjs <ruta a countries-50m.json>
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/home/user/repo/reels/package.json');
const { geoConicConformal, geoPath } = require('d3-geo');
const { feature } = require('topojson-client');
const topo = JSON.parse(readFileSync('process.argv[2] || '/tmp/fnt/node_modules/world-atlas/countries-50m.json''));
const fc = feature(topo, topo.objects.countries);
const UE = '040 056 100 191 196 203 208 233 246 250 276 300 348 372 380 428 440 442 470 528 616 620 642 703 705 724 752'.split(' ');
const EEE = ['352', '578', '438'], FUERA = ['020', '756', '826'];
const proj = geoConicConformal().rotate([-10, 0]).parallels([40, 64]);
const caja = { type: 'MultiPoint', coordinates: [[-24, 35], [34, 35], [-24, 66], [34, 66], [5, 71]] };
proj.fitExtent([[50, 460], [1030, 1380]], caja).clipExtent([[-200, 300], [1280, 1700]]);
const path = geoPath(proj).digits(1);
const paises = fc.features.map((f) => {
  const g = UE.includes(f.id) ? 'ue' : EEE.includes(f.id) ? 'eee' : FUERA.includes(f.id) ? 'fuera' : 'otro';
  const d = path(f); if (!d) return null;
  return { id: f.id, n: f.properties.name, g, d, c: path.centroid(f).map((v) => Math.round(v)) };
}).filter(Boolean).filter((p) => p.c[0] > -300 && p.c[0] < 1400 && p.c[1] > 200 && p.c[1] < 1800);
const cap = { Lisboa: [-9.14, 38.72], Madrid: [-3.7, 40.42], París: [2.35, 48.86], Bruselas: [4.35, 50.85], Ámsterdam: [4.9, 52.37], Luxemburgo: [6.13, 49.61], Berlín: [13.4, 52.52], Copenhague: [12.57, 55.68], Estocolmo: [18.07, 59.33], Helsinki: [24.94, 60.17], Tallin: [24.75, 59.44], Riga: [24.11, 56.95], Vilna: [25.28, 54.69], Varsovia: [21.01, 52.23], Praga: [14.42, 50.08], Viena: [16.37, 48.21], Bratislava: [17.11, 48.15], Budapest: [19.04, 47.5], Liubliana: [14.51, 46.06], Zagreb: [15.98, 45.81], Roma: [12.5, 41.9], 'La Valeta': [14.51, 35.9], Atenas: [23.73, 37.98], Nicosia: [33.36, 35.17], Sofía: [23.32, 42.7], Bucarest: [26.1, 44.43], Dublín: [-6.26, 53.35], Oslo: [10.75, 59.91], Reikiavik: [-21.94, 64.15], Vaduz: [9.52, 47.14], Andorra: [1.52, 42.51], Suiza: [7.45, 46.95], 'Reino Unido': [-0.13, 51.51] };
const puntos = Object.fromEntries(Object.entries(cap).map(([k, v]) => [k, proj(v).map((x) => Math.round(x))]));
writeFileSync('/home/user/repo/reels/src/explicador/data/europa.json', JSON.stringify({ fuente: 'Natural Earth 1:50m vía world-atlas (dominio público / ISC)', paises, puntos }));
console.log(paises.length, puntos.Madrid, puntos.Andorra, puntos.Reikiavik, puntos.Nicosia, puntos.Helsinki);
