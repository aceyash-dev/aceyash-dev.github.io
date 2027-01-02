import type { StyleSpecification } from 'maplibre-gl';
import { Map, MapControls, MapMarker, MarkerContent } from './vendor/mapcn/Map';
import { SectionHeading } from './SectionHeading';

/** Ramnagar, Varanasi, Uttar Pradesh. */
export const RAMNAGAR: [number, number] = [83.0257, 25.2854];

/** OpenStreetMap raster tiles as a MapLibre style — no API key, no vendor lock. */
const OSM_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
    }
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }]
};

/**
 * Where I am: a mapcn map on OpenStreetMap tiles, pinned on Ramnagar,
 * Varanasi, Uttar Pradesh.
 */
export function LocationSection() {
  return (
    <section className="section location-section" id="location" aria-labelledby="location-title">
      <div className="container">
        <SectionHeading
          id="location-title"
          index="04"
          label="Location"
          title="Based in"
          accent="Ramnagar"
          meta="Varanasi, Uttar Pradesh, India"
        />

        <div className="location-grid">
          <div className="location-map-wrap">
            <Map
              className="location-map"
              style={OSM_STYLE}
              center={RAMNAGAR}
              zoom={12}
              attributionControl={{ compact: true }}
            >
              <MapMarker longitude={RAMNAGAR[0]} latitude={RAMNAGAR[1]}>
                <MarkerContent>
                  <span className="mc-pin" />
                </MarkerContent>
              </MapMarker>
              <MapControls center={RAMNAGAR} zoom={12} />
            </Map>
          </div>

          <dl className="about-facts location-facts">
            <div className="fact">
              <dt>Place</dt>
              <dd>Ramnagar</dd>
            </div>
            <div className="fact">
              <dt>City</dt>
              <dd>Varanasi</dd>
            </div>
            <div className="fact">
              <dt>State</dt>
              <dd>Uttar Pradesh, India</dd>
            </div>
            <div className="fact">
              <dt>Coordinates</dt>
              <dd>25.2854° N, 83.0257° E</dd>
            </div>
            <div className="fact">
              <dt>Map data</dt>
              <dd>
                <a
                  href="https://www.openstreetmap.org/?mlat=25.2854&mlon=83.0257#map=14/25.2854/83.0257"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenStreetMap
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
