import { useRef, useMemo, useEffect } from 'react';
import type { ComponentType, Ref } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView as RNWebView, type WebViewProps } from 'react-native-webview';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';

// react-native-webview@14 declara overloads incompatibles con los tipos de
// React 19 (las props resuelven a `undefined`). El runtime es correcto; solo
// re-tipamos el componente para que el JSX compile.
const WebView = RNWebView as unknown as ComponentType<
  WebViewProps & { ref?: Ref<RNWebView> }
>;
import type { Parada } from '../utils/agente/api';

type MapaRutaProps = {
  paradas: Parada[];
  /** Ubicación de inicio del usuario. */
  inicio: { lat: number; lon: number };
  /** Índice (0-based) de la parada activa/seleccionada. */
  activa?: number | null;
  /** Se dispara cuando el usuario toca un marcador en el mapa. */
  onSelectParada?: (index: number) => void;
  height?: number;
};

/**
 * Mapa interactivo de la ruta usando Leaflet dentro de un WebView.
 * - Marca el punto de inicio y cada parada con un pin numerado.
 * - Dibuja la ruta conectando los puntos, animándola progresivamente.
 * - Notifica a React Native cuando se toca un marcador.
 * - Reacciona a la parada activa (centra y resalta) vía postMessage.
 */
export default function MapaRuta({
  paradas,
  inicio,
  activa,
  onSelectParada,
  height = 260,
}: MapaRutaProps) {
  const webRef = useRef<RNWebView>(null);
  const styles = useThemedStyles(createStyles);
  const { palette } = useTheme();

  // Solo paradas con coordenadas válidas.
  const puntos = useMemo(
    () =>
      paradas
        .filter((p) => typeof p.lat === 'number' && typeof p.lon === 'number')
        .map((p) => ({
          orden: p.orden,
          nombre: p.nombre,
          lat: p.lat as number,
          lon: p.lon as number,
        })),
    [paradas]
  );

  const html = useMemo(
    () =>
      construirHtml(inicio, puntos, {
        bg: palette.colors.background,
        tertiary: palette.colors.tertiary,
        primary: palette.colors.primary,
        warning: palette.colors.warning,
      }),
    [inicio, puntos, palette]
  );

  // Cuando cambia la parada activa desde RN, avisar al mapa.
  useEffect(() => {
    if (activa == null) return;
    webRef.current?.injectJavaScript(
      `window.__seleccionar && window.__seleccionar(${activa}); true;`
    );
  }, [activa]);

  return (
    <View style={[styles.wrapper, { height }]}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html }}
        style={styles.web}
        scrollEnabled={false}
        onMessage={(e) => {
          try {
            const data = JSON.parse(e.nativeEvent.data);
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
// HTML del mapa (Leaflet desde CDN, tiles OSM, sin API key).
// ---------------------------------------------------------------------
function construirHtml(
  inicio: { lat: number; lon: number },
  puntos: { orden: number; nombre: string; lat: number; lon: number }[],
  tema: { bg: string; tertiary: string; primary: string; warning: string }
): string {
  const puntosJson = JSON.stringify(puntos);
  const inicioJson = JSON.stringify(inicio);
  const { bg, tertiary, primary, warning } = tema;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { margin:0; padding:0; height:100%; width:100%; background:${bg}; }
    .pin {
      display:flex; align-items:center; justify-content:center;
      width:30px; height:30px; border-radius:50% 50% 50% 0;
      transform: rotate(-45deg);
      /* pin label — fixed white for contrast over colored pin backgrounds */
      color:#fff; font-weight:800; font-size:13px;
      box-shadow:0 2px 6px rgba(0,0,0,0.4);
      /* pin label — fixed white for contrast over colored pin backgrounds */
      border:2px solid #fff;
    }
    .pin span { transform: rotate(45deg); }
    .pin-start { background:${tertiary}; }
    .pin-stop { background:${primary}; }
    .pin-active { background:${warning}; transform: rotate(-45deg) scale(1.25); z-index:1000; }
    .leaflet-popup-content { font-weight:600; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var inicio = ${inicioJson};
    var puntos = ${puntosJson};

    var map = L.map('map', { zoomControl:false, attributionControl:false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    function icono(texto, clase) {
      return L.divIcon({
        className: '',
        html: '<div class="pin ' + clase + '"><span>' + texto + '</span></div>',
        iconSize: [30,30],
        iconAnchor: [15,28],
      });
    }

    // Punto de inicio.
    L.marker([inicio.lat, inicio.lon], { icon: icono('★','pin-start') })
      .addTo(map)
      .bindPopup('Punto de inicio');

    // Marcadores de paradas.
    var markers = [];
    puntos.forEach(function(p, i){
      var m = L.marker([p.lat, p.lon], { icon: icono(p.orden,'pin-stop') })
        .addTo(map)
        .bindPopup('<b>' + p.orden + '. ' + p.nombre + '</b>');
      m.on('click', function(){
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(
          JSON.stringify({ type:'select', index:i })
        );
      });
      markers.push(m);
    });

    // Ajustar vista a todos los puntos.
    var coords = [[inicio.lat, inicio.lon]].concat(puntos.map(function(p){ return [p.lat,p.lon]; }));
    if (coords.length > 1) {
      map.fitBounds(coords, { padding:[40,40] });
    } else {
      map.setView([inicio.lat, inicio.lon], 15);
    }

    // Ruta animada: dibujar la polyline segmento a segmento.
    var rutaLatLngs = coords;
    var dibujada = [rutaLatLngs[0]];
    var linea = L.polyline([rutaLatLngs[0]], {
      color: '${tertiary}', weight: 4, opacity: 0.9, dashArray: '1,8', lineCap:'round'
    }).addTo(map);

    var idx = 1;
    function animarRuta() {
      if (idx >= rutaLatLngs.length) return;
      var desde = rutaLatLngs[idx-1];
      var hasta = rutaLatLngs[idx];
      var pasos = 20, paso = 0;
      var interp = setInterval(function(){
        paso++;
        var t = paso/pasos;
        var lat = desde[0] + (hasta[0]-desde[0])*t;
        var lng = desde[1] + (hasta[1]-desde[1])*t;
        var pts = dibujada.concat([[lat,lng]]);
        linea.setLatLngs(pts);
        if (paso >= pasos) {
          clearInterval(interp);
          dibujada.push(hasta);
          idx++;
          setTimeout(animarRuta, 120);
        }
      }, 16);
    }
    setTimeout(animarRuta, 400);

    // Selección desde React Native.
    var activo = null;
    window.__seleccionar = function(i){
      markers.forEach(function(m, j){
        var p = puntos[j];
        var clase = (j === i) ? 'pin-active' : 'pin-stop';
        m.setIcon(icono(p.orden, clase));
      });
      if (markers[i]) {
        map.panTo(markers[i].getLatLng(), { animate:true });
        markers[i].openPopup();
      }
      activo = i;
    };
  </script>
</body>
</html>`;
}

const createStyles = (p: Palette) =>
  StyleSheet.create({
    wrapper: {
      borderRadius: 18,
      overflow: 'hidden',
      marginBottom: 20,
      backgroundColor: p.colors.surfaceTint,
    },
    web: { flex: 1, backgroundColor: 'transparent' },
  });
