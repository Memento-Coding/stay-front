import { useRef, useMemo, useEffect, useState, useCallback } from 'react';
import type { ComponentType, Ref } from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { WebView as RNWebView, type WebViewProps } from 'react-native-webview';
import { useTheme } from '@stay/theme';
import type { Parada } from '../utils/agente/api';

// react-native-webview@14 declara overloads incompatibles con los tipos de
// React 19 (las props resuelven a `undefined`). El runtime es correcto; solo
// re-tipamos el componente para que el JSX compile.
const WebView = RNWebView as unknown as ComponentType<
  WebViewProps & { ref?: Ref<RNWebView> }
>;

/** Centro de Tuluá: vista inicial mientras llega la ubicación del usuario. */
const CENTRO_DEFECTO = { lat: 4.0847, lon: -76.1954 };

export type PuntoMapa = { orden: number; nombre: string; lat: number; lon: number };

type MapaItinerarioProps = {
  /** Ubicación del usuario (punto de partida). */
  inicio: { lat: number; lon: number } | null;
  /** Paradas con coordenadas, en orden de visita. */
  puntos: PuntoMapa[];
  /** Cuántas paradas se muestran ya. Al subir, el mapa anima la nueva. */
  revelados: number;
  /** Mientras el agente trabaja se dibuja un radar sobre el usuario. */
  buscando: boolean;
  /** Índice (0-based) de la parada resaltada. */
  activa: number | null;
  onSelectParada?: (index: number) => void;
  style?: StyleProp<ViewStyle>;
};

/** Convierte paradas del agente en puntos dibujables (descarta las sin coords). */
export function puntosDeParadas(paradas: Parada[]): PuntoMapa[] {
  return paradas
    .filter((p) => typeof p.lat === 'number' && typeof p.lon === 'number')
    .map((p) => ({
      orden: p.orden,
      nombre: p.nombre,
      lat: p.lat as number,
      lon: p.lon as number,
    }));
}

/**
 * Mapa protagonista del planificador (Leaflet en un WebView).
 *
 * El HTML se carga una sola vez por tema; a partir de ahí React Native le
 * envía el estado completo (`window.__estado`) y el mapa calcula la
 * diferencia: añade los pines nuevos con animación, dibuja el tramo de ruta
 * hacia cada uno, activa el radar de búsqueda o resalta una parada. Así la
 * cadencia de la animación la marca RN y el listado va sincronizado.
 */
export default function MapaItinerario({
  inicio,
  puntos,
  revelados,
  buscando,
  activa,
  onSelectParada,
  style,
}: MapaItinerarioProps) {
  const webRef = useRef<RNWebView>(null);
  const { palette, scheme } = useTheme();
  const c = palette.colors;
  const [listo, setListo] = useState(false);

  const html = useMemo(
    () =>
      construirHtml(scheme, {
        bg: c.background,
        surface: c.surface,
        primary: c.primary,
        onPrimary: c.text.secondary,
        accent: c.secondary,
        text: c.text.primary,
      }),
    [scheme, c]
  );

  // Al cambiar de tema el WebView recarga: hay que esperar un nuevo 'ready'.
  useEffect(() => setListo(false), [html]);

  const sincronizar = useCallback(() => {
    const estado = JSON.stringify({
      inicio: inicio ?? null,
      centro: inicio ?? CENTRO_DEFECTO,
      puntos,
      revelados,
      buscando,
      activa,
    });
    webRef.current?.injectJavaScript(
      `window.__estado && window.__estado(${estado}); true;`
    );
  }, [inicio, puntos, revelados, buscando, activa]);

  useEffect(() => {
    if (listo) sincronizar();
  }, [listo, sincronizar]);

  return (
    <View style={[styles.wrapper, { backgroundColor: c.surfaceTint }, style]}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        // Con baseUrl el WebView envía un Referer: la política de teselas de
        // OpenStreetMap bloquea las peticiones que llegan sin él.
        source={{ html, baseUrl: 'https://com.memento.stay/' }}
        style={styles.web}
        scrollEnabled={false}
        // El mapa es decorativo para lectores de pantalla: la misma
        // información está en el listado accesible de paradas.
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        onMessage={(e) => {
          try {
            const data = JSON.parse(e.nativeEvent.data);
            if (data.type === 'ready') setListo(true);
            if (data.type === 'select' && typeof data.index === 'number') {
              onSelectParada?.(data.index);
            }
          } catch {
            // mensaje no-JSON, ignorar
          }
        }}
      />
    </View>
  );
}

// ---------------------------------------------------------------------
// HTML del mapa (Leaflet desde CDN, teselas OSM, sin API key).
// ---------------------------------------------------------------------
function construirHtml(
  scheme: 'light' | 'dark',
  t: {
    bg: string;
    surface: string;
    primary: string;
    onPrimary: string;
    accent: string;
    text: string;
  }
): string {
  // Teselas de OpenStreetMap (sin API key). Se atenúan con un filtro CSS
  // para que el color lo pongan la ruta y los pines; en modo oscuro se
  // invierten para obtener un mapa nocturno acorde al tema.
  // Para producción conviene un proveedor con key (MapTiler, Stadia): la
  // política de uso de tile.openstreetmap.org no admite apps con mucho tráfico.
  const filtroTeselas =
    scheme === 'dark'
      ? 'invert(1) hue-rotate(180deg) saturate(.45) brightness(.9) contrast(.9)'
      : 'saturate(.7) contrast(.95)';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { margin:0; padding:0; height:100%; width:100%; background:${t.bg}; }
    .leaflet-tile-pane { filter: ${filtroTeselas}; }
    .leaflet-control-attribution { font-size:9px; background:${t.surface}B3 !important; color:${t.text}; }
    .leaflet-control-attribution a { color:${t.text}; }

    /* Pines numerados de parada */
    .pin {
      width:30px; height:30px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      background:${t.primary}; color:${t.onPrimary};
      font:800 13px -apple-system, system-ui, sans-serif;
      border:3px solid ${t.surface};
      box-shadow:0 3px 10px rgba(0,0,0,.35);
      transition: transform .25s ease, background .25s ease;
    }
    .pin.drop { animation: drop .55s cubic-bezier(.2,1.4,.4,1) both; }
    .pin.activa { background:${t.accent}; transform:scale(1.25); }
    @keyframes drop {
      0% { transform: translateY(-36px) scale(.4); opacity:0; }
      60% { opacity:1; }
      100% { transform: translateY(0) scale(1); opacity:1; }
    }
    .etiqueta {
      background:${t.surface}; color:${t.text}; border:none; border-radius:10px;
      font:700 12px -apple-system, system-ui, sans-serif; padding:4px 8px;
      box-shadow:0 2px 8px rgba(0,0,0,.25);
    }
    .etiqueta:before { display:none; }

    /* Punto del usuario con halo */
    .yo { position:relative; width:18px; height:18px; }
    .yo .nucleo {
      position:absolute; inset:0; border-radius:50%;
      background:${t.primary}; border:3px solid ${t.surface};
      box-shadow:0 2px 6px rgba(0,0,0,.35);
    }
    .yo .halo {
      position:absolute; left:50%; top:50%; width:18px; height:18px;
      margin:-9px 0 0 -9px; border-radius:50%; background:${t.primary};
      opacity:.35; animation: halo 2.2s ease-out infinite;
    }
    @keyframes halo { from { transform:scale(1); opacity:.4; } to { transform:scale(3.2); opacity:0; } }

    /* Radar mientras el agente busca lugares */
    .radar { position:relative; width:0; height:0; }
    .radar span {
      position:absolute; left:-110px; top:-110px; width:220px; height:220px;
      border-radius:50%; border:2px solid ${t.primary};
      background:${t.primary}14; opacity:0;
      animation: radar 2.4s ease-out infinite;
    }
    .radar span:nth-child(2) { animation-delay:.8s; }
    .radar span:nth-child(3) { animation-delay:1.6s; }
    @keyframes radar { from { transform:scale(.1); opacity:.9; } to { transform:scale(1); opacity:0; } }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    function avisar(msg) {
      window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify(msg));
    }

    var map = L.map('map', { zoomControl:false, attributionControl:true });
    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
    map.setView([4.0847, -76.1954], 14);

    var S = { inicio:null, firma:'', puntos:[], mostrados:0, activa:null, buscando:false };
    var yo = null, radar = null, markers = [], tramos = [];

    function iconoParada(n, clases) {
      return L.divIcon({
        className:'',
        html:'<div class="pin ' + clases + '">' + n + '</div>',
        iconSize:[30,30], iconAnchor:[15,15]
      });
    }

    function limpiar() {
      markers.forEach(function(m){ map.removeLayer(m); });
      tramos.forEach(function(l){ map.removeLayer(l); });
      markers = []; tramos = []; S.mostrados = 0; S.activa = null;
    }

    function encuadrar() {
      var coords = S.puntos.map(function(p){ return [p.lat, p.lon]; });
      if (S.inicio) coords.push([S.inicio.lat, S.inicio.lon]);
      if (coords.length > 1) {
        map.flyToBounds(coords, { padding:[48,48], duration:.9 });
      }
    }

    // Dibuja el tramo desde el punto anterior hasta la parada i, avanzando
    // poco a poco para que se vea la ruta "crecer".
    function animarTramo(desde, hasta) {
      var linea = L.polyline([desde], {
        color:'${t.primary}', weight:5, opacity:.9, lineCap:'round', lineJoin:'round'
      }).addTo(map);
      tramos.push(linea);
      var inicioT = null, dur = 550;
      function paso(ts) {
        if (!inicioT) inicioT = ts;
        var k = Math.min(1, (ts - inicioT) / dur);
        var e = 1 - Math.pow(1 - k, 3);
        linea.setLatLngs([desde, [desde[0] + (hasta[0]-desde[0])*e, desde[1] + (hasta[1]-desde[1])*e]]);
        if (k < 1) requestAnimationFrame(paso);
      }
      requestAnimationFrame(paso);
    }

    function revelar(i) {
      var p = S.puntos[i];
      var anterior = i === 0
        ? (S.inicio ? [S.inicio.lat, S.inicio.lon] : null)
        : [S.puntos[i-1].lat, S.puntos[i-1].lon];
      if (anterior) animarTramo(anterior, [p.lat, p.lon]);
      var m = L.marker([p.lat, p.lon], { icon: iconoParada(p.orden, 'drop'), zIndexOffset: 100 + i })
        .addTo(map)
        .bindTooltip(p.nombre, { direction:'top', offset:[0,-16], className:'etiqueta' });
      m.on('click', function(){ avisar({ type:'select', index:i }); });
      markers.push(m);
    }

    function seleccionar(i) {
      markers.forEach(function(m, j){
        m.setIcon(iconoParada(S.puntos[j].orden, j === i ? 'activa' : ''));
        m.setZIndexOffset(j === i ? 1000 : 100 + j);
        if (j !== i) m.closeTooltip();
      });
      if (i != null && markers[i]) {
        map.panTo(markers[i].getLatLng(), { animate:true });
        markers[i].openTooltip();
      }
      S.activa = i;
    }

    function ponerRadar(on) {
      if (on && !radar && S.inicio) {
        radar = L.marker([S.inicio.lat, S.inicio.lon], {
          icon: L.divIcon({ className:'', html:'<div class="radar"><span></span><span></span><span></span></div>', iconSize:[0,0] }),
          interactive:false, zIndexOffset:-100
        }).addTo(map);
        map.flyTo([S.inicio.lat, S.inicio.lon], 15, { duration:.8 });
      } else if (!on && radar) {
        map.removeLayer(radar); radar = null;
      }
      S.buscando = on;
    }

    window.__estado = function(e) {
      // Punto del usuario.
      if (e.inicio) {
        var cambio = !S.inicio || S.inicio.lat !== e.inicio.lat || S.inicio.lon !== e.inicio.lon;
        S.inicio = e.inicio;
        if (!yo) {
          yo = L.marker([e.inicio.lat, e.inicio.lon], {
            icon: L.divIcon({ className:'', html:'<div class="yo"><div class="halo"></div><div class="nucleo"></div></div>', iconSize:[18,18], iconAnchor:[9,9] }),
            interactive:false, zIndexOffset:50
          }).addTo(map);
        } else if (cambio) {
          yo.setLatLng([e.inicio.lat, e.inicio.lon]);
        }
        if (cambio && e.puntos.length === 0) map.setView([e.inicio.lat, e.inicio.lon], 15);
      }

      // Itinerario nuevo (o vacío): reiniciar capas.
      var firma = JSON.stringify(e.puntos);
      if (firma !== S.firma) {
        limpiar();
        S.firma = firma;
        S.puntos = e.puntos;
        if (S.puntos.length) encuadrar();
        else if (S.inicio) map.flyTo([S.inicio.lat, S.inicio.lon], 15, { duration:.6 });
      }

      if (e.buscando !== S.buscando) ponerRadar(e.buscando);

      var objetivo = Math.min(e.revelados, S.puntos.length);
      while (S.mostrados < objetivo) { revelar(S.mostrados); S.mostrados++; }

      if (e.activa !== S.activa) seleccionar(e.activa);
    };

    avisar({ type:'ready' });
  </script>
</body>
</html>`;
}

const styles = StyleSheet.create({
  wrapper: { overflow: 'hidden' },
  web: { flex: 1, backgroundColor: 'transparent' },
});
