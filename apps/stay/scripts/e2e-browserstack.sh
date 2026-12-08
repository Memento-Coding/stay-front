#!/usr/bin/env bash
# Corre los flujos Maestro de .maestro/ en BrowserStack App Automate.
#
# Uso:
#   scripts/e2e-browserstack.sh <android|ios> <ruta .apk|.ipa> [tag]
#   tag: smoke (por defecto) | regresion | usuario | propietario | todos
#
# Variables requeridas:
#   BROWSERSTACK_USERNAME, BROWSERSTACK_ACCESS_KEY
#   USER_EMAIL, USER_PASSWORD, OWNER_EMAIL, OWNER_PASSWORD
# Opcionales:
#   PLACE_ID, EVENT_ID, BS_DEVICES (separados por coma), BS_PROJECT
#   BS_FLOWS: rutas concretas separadas por espacio (ignora el tag),
#             p. ej. "usuario/U02_registro.yaml propietario/P01_registro_propietario.yaml"
set -euo pipefail

PLATAFORMA="${1:?Plataforma: android o ios}"
APP="${2:?Ruta del .apk o .ipa}"
TAG="${3:-smoke}"

: "${BROWSERSTACK_USERNAME:?Falta BROWSERSTACK_USERNAME}"
: "${BROWSERSTACK_ACCESS_KEY:?Falta BROWSERSTACK_ACCESS_KEY}"

API="https://api-cloud.browserstack.com/app-automate/maestro/v2"
AUTH="${BROWSERSTACK_USERNAME}:${BROWSERSTACK_ACCESS_KEY}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

case "$PLATAFORMA" in
  android) DEVICES_DEF="Samsung Galaxy S23-13.0,Google Pixel 8-14.0" ;;
  ios)     DEVICES_DEF="iPhone 15-17.0,iPhone 14-16.0" ;;
  *) echo "Plataforma inválida: $PLATAFORMA" >&2; exit 1 ;;
esac
DEVICES="${BS_DEVICES:-$DEVICES_DEF}"

# 1. Empaqueta los flujos dentro de una carpeta padre (requisito de BrowserStack).
mkdir -p "$TMP/stay-e2e"
cp -R "$RAIZ/.maestro/." "$TMP/stay-e2e/"
rm -f "$TMP/stay-e2e/CASOS_DE_USO.md" "$TMP/stay-e2e/README.md"
(cd "$TMP" && zip -qr flows.zip stay-e2e)

# 2. Elige los flujos por tag (BrowserStack recibe rutas en "execute").
if [ -n "${BS_FLOWS:-}" ]; then FLUJOS=$(printf '%s\n' $BS_FLOWS); else
FLUJOS=$(cd "$TMP/stay-e2e" && for f in usuario/*.yaml propietario/*.yaml; do
  if [ "$TAG" = "todos" ] || grep -qE "^tags:.*\b${TAG}\b" "$f"; then echo "$f"; fi
done); fi
[ -n "$FLUJOS" ] || { echo "Ningún flujo tiene el tag '$TAG'" >&2; exit 1; }
echo "Flujos a ejecutar ($TAG):"; echo "$FLUJOS" | sed 's/^/  - /'

# 3. Sube la app y la suite.
echo "Subiendo app..."
APP_URL=$(curl -sf -u "$AUTH" -X POST "$API/app" -F "file=@${APP}" \
  | python3 -c 'import sys,json; print(json.load(sys.stdin)["app_url"])')
echo "Subiendo suite..."
SUITE_URL=$(curl -sf -u "$AUTH" -X POST "$API/test-suite" -F "file=@${TMP}/flows.zip" \
  | python3 -c 'import sys,json; print(json.load(sys.stdin)["test_suite_url"])')

# 4. Lanza el build con las credenciales de prueba como variables de entorno.
PAYLOAD=$(PLATAFORMA="$PLATAFORMA" FLUJOS="$FLUJOS" DEVICES="$DEVICES" APP_URL="$APP_URL" SUITE_URL="$SUITE_URL" TAG="$TAG" python3 - <<'PY'
import json, os
env = {k: os.environ[k] for k in
       ("USER_EMAIL", "USER_PASSWORD", "OWNER_EMAIL", "OWNER_PASSWORD", "PLACE_ID", "EVENT_ID")
       if os.environ.get(k)}
print(json.dumps({
    "app": os.environ["APP_URL"],
    "testSuite": os.environ["SUITE_URL"],
    "project": os.environ.get("BS_PROJECT", "Stay"),
    "buildTag": os.environ["TAG"],
    "devices": [d.strip() for d in os.environ["DEVICES"].split(",") if d.strip()],
    "execute": os.environ["FLUJOS"].split(),
    "setEnvVariables": env,
    "deviceLogs": "true",
    "networkLogs": "true",
    "video": "true",
    # La app sigue el idioma del teléfono y los flujos buscan textos en español.
    # En iOS el idioma va como argumento de launchApp en cada flujo.
    **({"language": "es", "locale": "CO"} if os.environ.get("PLATAFORMA") == "android" else {}),
}))
PY
)
BUILD_ID=$(curl -sf -u "$AUTH" -X POST "$API/$PLATAFORMA/build" \
  -H "Content-Type: application/json" -d "$PAYLOAD" \
  | python3 -c 'import sys,json; print(json.load(sys.stdin)["build_id"])')
echo "Build lanzado: $BUILD_ID"
echo "Dashboard: https://app-automate.browserstack.com/dashboard/v2/builds/$BUILD_ID"

# 5. Espera el resultado (sale con código 1 si falla, útil en CI).
while true; do
  ESTADO=$(curl -sf -u "$AUTH" "$API/builds/$BUILD_ID" \
    | python3 -c 'import sys,json; print(json.load(sys.stdin)["status"])')
  case "$ESTADO" in
    running|queued) sleep 30 ;;
    passed) echo "✅ Build $BUILD_ID: passed"; exit 0 ;;
    *) echo "❌ Build $BUILD_ID: $ESTADO"; exit 1 ;;
  esac
done
