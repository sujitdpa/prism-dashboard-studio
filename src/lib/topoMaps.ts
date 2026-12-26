import * as echarts from 'echarts';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import usAtlas from 'us-atlas/states-10m.json';

type GeoJsonFC = {
  type: 'FeatureCollection';
  features: Array<{
    type: 'Feature';
    id?: string | number;
    properties: Record<string, unknown>;
    geometry: unknown;
  }>;
};

let cachedWorld: GeoJsonFC | null = null;
let cachedUs: GeoJsonFC | null = null;
const registered = new Set<string>();

export function getWorldGeoJson(): GeoJsonFC {
  if (!cachedWorld) {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const fc = feature(topo, topo.objects.countries) as unknown as GeoJsonFC;
    cachedWorld = {
      type: 'FeatureCollection',
      features: fc.features.filter((f) => f.properties?.name !== 'Antarctica'),
    };
  }
  return cachedWorld;
}

export function getUsGeoJson(): GeoJsonFC {
  if (!cachedUs) {
    const topo = usAtlas as unknown as Topology<{ states: GeometryCollection }>;
    const fc = feature(topo, topo.objects.states) as unknown as GeoJsonFC;
    // Keep continental US + Alaska/Hawaii (exclude tiny outlying territories that stretch bbox)
    const excluded = new Set([
      'Puerto Rico',
      'Guam',
      'American Samoa',
      'United States Virgin Islands',
      'Commonwealth of the Northern Mariana Islands',
    ]);
    cachedUs = {
      type: 'FeatureCollection',
      features: fc.features.filter((f) => !excluded.has(String(f.properties?.name || ''))),
    };
  }
  return cachedUs;
}

export function ensureMapRegistered(scope: 'world' | 'us'): string {
  const mapName = scope === 'us' ? 'prism_us' : 'prism_world';
  if (registered.has(mapName)) return mapName;

  if (scope === 'us') {
    // Pass specialAreas offsets for sleek US composition
    echarts.registerMap(mapName, getUsGeoJson() as Parameters<typeof echarts.registerMap>[1], {
      Alaska: { left: -131, top: 25, width: 15 },
      Hawaii: { left: -110, top: 28, width: 5 },
    });
  } else {
    echarts.registerMap(mapName, getWorldGeoJson() as Parameters<typeof echarts.registerMap>[1]);
  }
  registered.add(mapName);
  return mapName;
}

export function getRawMapGeoJson(scope: 'world' | 'us'): GeoJsonFC {
  return scope === 'us' ? getUsGeoJson() : getWorldGeoJson();
}
