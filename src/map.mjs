// Builds the inline world map (SVG) for the hero.
// Land is drawn as one shape; the countries where Sònia has worked are drawn on top.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const world = JSON.parse(readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8'));

// ISO 3166-1 numeric codes used by world-atlas.
const ISO = {
  burkina: '854',
  mozambique: '508',
  france: '250',
  colombia: '170',
  brazil: '076',
  spain: '724',
  portugal: '620',
  chile: '152',
};

const BASE = [-43.94, -19.92]; // Belo Horizonte (lon, lat)
const WIDTH = 1280;

// Keep only the polygons whose average longitude is east of `minLon`
// (drops French Guiana from France).
function keepEastOf(f, minLon) {
  if (f.geometry.type !== 'MultiPolygon') return f;
  const coordinates = f.geometry.coordinates.filter((poly) => {
    const ring = poly[0];
    const avg = ring.reduce((s, p) => s + p[0], 0) / ring.length;
    return avg > minLon;
  });
  return { ...f, geometry: { type: 'MultiPolygon', coordinates } };
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// Flat (equirectangular) map cropped from 78°N to 58°S, as in the editorial design.
export function buildMapSvg({ title, desc }) {
  const W = WIDTH;
  const H = 560;
  const land = feature(world, world.objects.land);
  const projection = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2 + H * 0.08]);
  const path = geoPath(projection).digits(1);
  const top = Math.round(projection([0, 78])[1]);
  const height = Math.round(projection([0, -58])[1]) - top;

  const features = feature(world, world.objects.countries).features;
  const countryPaths = Object.entries(ISO)
    .map(([key, id]) => {
      let f = features.find((x) => x.id === id);
      if (!f) throw new Error(`Country ${key} (${id}) not found`);
      if (key === 'france') f = keepEastOf(f, -20);
      return `<path class="map__country" data-country="${key}" d="${path(f)}"/>`;
    })
    .join('');

  const [bx, by] = projection(BASE).map((v) => Math.round(v * 10) / 10);
  // Where the "Today I live here" note goes, in % of the map box.
  const here = { left: ((bx / W) * 100).toFixed(2), top: (((by - top) / height) * 100).toFixed(2) };

  const svg =
    `<svg class="map__svg" viewBox="0 ${top} ${W} ${height}" role="img" aria-labelledby="map-title map-desc" focusable="false">` +
    `<title id="map-title">${escapeAttr(title)}</title>` +
    `<desc id="map-desc">${escapeAttr(desc)}</desc>` +
    `<path class="map__land" d="${path(land)}"/>` +
    `<g class="map__countries">${countryPaths}</g>` +
    `<circle class="map__base" cx="${bx}" cy="${by}" r="5"/>` +
    `</svg>`;
  return { svg, here };
}
