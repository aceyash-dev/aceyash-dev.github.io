/**
 * mapcn "Map" (https://www.mapcn.dev), by Anmol Saini
 * (https://github.com/AnmolSaini16/mapcn, MIT).
 *
 * Adapted for this portfolio: a trimmed Map + MapMarker + MarkerContent +
 * MapControls (the routes, arcs, clusters and popups are dropped), Tailwind
 * classes replaced with the `.mc-*` rules in map.css, and the basemap is passed
 * in by the caller so the map can use OpenStreetMap tiles.
 */
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react';
import { createPortal } from 'react-dom';
import type * as MapLibreGL from 'maplibre-gl';
import type { MapOptions, StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './map.css';

type MapLibreModule = typeof MapLibreGL;

let maplibrePromise: Promise<MapLibreModule> | null = null;

function loadMapLibre() {
  maplibrePromise ??= import('maplibre-gl')
    .then((lib) => {
      if (!lib.getWorkerUrl()) {
        lib.setWorkerUrl(`https://unpkg.com/maplibre-gl@${lib.getVersion()}/dist/maplibre-gl-worker.mjs`);
      }
      return lib;
    })
    .catch((error) => {
      maplibrePromise = null;
      throw error;
    });
  return maplibrePromise;
}

type MapStyleOption = string | StyleSpecification;

type MapContextValue = {
  map: MapLibreGL.Map | null;
  mapLib: MapLibreModule | null;
  isLoaded: boolean;
};

const MapContext = createContext<MapContextValue | null>(null);

function useMap() {
  const context = useContext(MapContext);
  if (!context) throw new Error('Map components must be used within Map');
  return context;
}

export type MapRef = MapLibreGL.Map;

export type MapProps = {
  children?: ReactNode;
  className?: string;
  /** Basemap style (a URL or a MapLibre style object). */
  style?: MapStyleOption;
} & Omit<MapOptions, 'container' | 'style'>;

export const Map = forwardRef<MapRef, MapProps>(function Map(
  { children, className = '', style, ...props },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const [mapLib, setMapLib] = useState<MapLibreModule | null>(null);
  const [mapInstance, setMapInstance] = useState<MapLibreGL.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const styleRef = useRef(style);
  styleRef.current = style;
  const optionsRef = useRef(props);
  optionsRef.current = props;

  useImperativeHandle(ref, () => mapInstance as MapLibreGL.Map, [mapInstance]);

  useEffect(() => {
    let cancelled = false;
    let map: MapLibreGL.Map | undefined;

    loadMapLibre()
      .then((lib) => {
        if (cancelled || !containerRef.current) return;

        const instance = new lib.Map({
          container: containerRef.current,
          style: styleRef.current,
          attributionControl: { compact: true },
          ...optionsRef.current
        });
        map = instance;

        instance.on('load', () => setIsLoaded(true));

        // The map mounts inside a hidden page view; keep its canvas sized to
        // the container whenever that view becomes visible or the window moves.
        const observer = new ResizeObserver(() => instance.resize());
        observer.observe(containerRef.current);
        resizeObserverRef.current = observer;

        setMapLib(lib);
        setMapInstance(instance);
      })
      .catch(() => {
        /* WebGL2 unavailable — the empty container stays */
      });

    return () => {
      cancelled = true;
      resizeObserverRef.current?.disconnect();
      resizeObserverRef.current = null;
      if (!map) return;
      map.remove();
      setIsLoaded(false);
      setMapInstance(null);
    };
  }, []);

  const contextValue = useMemo(
    () => ({ map: mapInstance, mapLib, isLoaded }),
    [mapInstance, mapLib, isLoaded]
  );

  return (
    <MapContext.Provider value={contextValue}>
      <div ref={containerRef} className={`mc-map ${className}`.trim()}>
        {!isLoaded ? (
          <div className="mc-loader" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        ) : null}
        {mapInstance && children}
      </div>
    </MapContext.Provider>
  );
});

type MarkerContextValue = {
  marker: MapLibreGL.Marker;
};

const MarkerContext = createContext<MarkerContextValue | null>(null);

function useMarkerContext() {
  const context = useContext(MarkerContext);
  if (!context) throw new Error('Marker components must be used within MapMarker');
  return context;
}

export type MapMarkerProps = {
  longitude: number;
  latitude: number;
  children?: ReactNode;
  className?: string;
};

export function MapMarker({ longitude, latitude, children }: MapMarkerProps) {
  const { map, mapLib } = useMap();
  const markerRef = useRef<MapLibreGL.Marker | null>(null);

  useEffect(() => {
    if (!map || !mapLib) return undefined;

    const marker = new mapLib.Marker({ element: document.createElement('div') })
      .setLngLat([longitude, latitude])
      .addTo(map);
    markerRef.current = marker;

    return () => {
      marker.remove();
      markerRef.current = null;
    };
  }, [map, mapLib, longitude, latitude]);

  if (!markerRef.current) return null;
  return <MarkerContext.Provider value={{ marker: markerRef.current }}>{children}</MarkerContext.Provider>;
}

export function MarkerContent({ children, className = '' }: { children?: ReactNode; className?: string }) {
  const { marker } = useMarkerContext();
  const element = marker.getElement();

  return createPortal(
    <div className={`mc-marker ${className}`.trim()}>{children}</div>,
    element
  );
}

/** Zoom in, zoom out and re-centre. */
export function MapControls({ center, zoom }: { center: [number, number]; zoom: number }) {
  const { map } = useMap();
  const [coords, setCoords] = useState({ lng: center[0], lat: center[1] });

  const onMove = useCallback(() => {
    if (!map) return;
    const c = map.getCenter();
    setCoords({ lng: c.lng, lat: c.lat });
  }, [map]);

  useEffect(() => {
    if (!map) return undefined;
    map.on('move', onMove);
    return () => {
      map.off('move', onMove);
    };
  }, [map, onMove]);

  if (!map) return null;

  return (
    <div className="mc-controls">
      <button type="button" className="mc-control" aria-label="Zoom in" onClick={() => map.zoomIn()}>
        +
      </button>
      <button type="button" className="mc-control" aria-label="Zoom out" onClick={() => map.zoomOut()}>
        −
      </button>
      <button
        type="button"
        className="mc-control"
        aria-label="Re-centre on Ramnagar"
        onClick={() => map.flyTo({ center, zoom })}
      >
        ⌖
      </button>
      <span className="mc-readout" aria-hidden="true">
        {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
      </span>
    </div>
  );
}
