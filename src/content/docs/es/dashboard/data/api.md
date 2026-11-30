---
title: Data API
---

La Data API de Grillo Cloud da a su propio software acceso de solo lectura a los sensores, reportes de estado, eventos sísmicos y disparos de un proyecto. Úsela para alimentar un sistema de gestión de edificios, un SCADA, un informe o su propio panel.

- URL base: `https://api.grillo.io`
- Todas las respuestas son JSON.
- La API lee datos; no puede cambiar nada en su proyecto.
- La descripción OpenAPI 3.1 completa está en [`https://api.grillo.io/v1/openapi.yaml`](https://api.grillo.io/v1/openapi.yaml). No necesita clave.

La API forma parte del [plan](/es/dashboard/plans) Enterprise. Para los datos de formas de onda, [descárguelos](/es/dashboard/data/waveforms#descargar-formas-de-onda) desde **Waveforms** en Grillo Cloud.

## Obtener una clave de API

En un proyecto Enterprise, [contacte con el soporte de Grillo](/es/support/contact) indicando el nombre de su proyecto y para qué es la clave, por ejemplo «Partner SCADA». Grillo emite la clave y se la envía.

- Cada clave lee un solo proyecto.
- Un proyecto puede tener hasta 10 claves activas. Use una clave distinta para cada sistema, para poder revocar una sin afectar a las demás.
- Grillo solo guarda una huella de la clave, así que una clave perdida no se puede recuperar. Pida una nueva.
- Para revocar una clave, contacte con el soporte de Grillo. Todo lo que la use deja de funcionar en pocos segundos.

No ponga las claves en páginas web, aplicaciones ni en el control de código fuente. Cualquiera que tenga la clave puede leer los datos del proyecto.

## Autenticación

Envíe la clave en el encabezado `Authorization`:

```bash
curl -H "Authorization: Bearer grillo_sk_..." https://api.grillo.io/v1/project
```

Las claves empiezan por `grillo_sk_`. Una clave ausente, mal formada o revocada recibe `401 unauthorized`.

## Convenciones

**Las horas** están en RFC 3339 en UTC, por ejemplo `2026-10-12T14:30:00Z`. Los parámetros de consulta también aceptan una fecha simple, como `2026-10-12`, que significa medianoche UTC.

**Las listas** se paginan con `limit` (1–500, 100 por defecto) y `offset` (0 por defecto). Las respuestas incluyen el total:

```json
{
  "data": [ ... ],
  "total": 142,
  "limit": 100,
  "offset": 0
}
```

**Los sensores** se pueden indicar por Device ID (`9C139EAE2360`) o por código de estación (`HT012`).

**Ubicaciones.** Si su proyecto tiene activado el enmascaramiento de ubicación, las posiciones de los sensores están a 500–1000 m del sitio real, como en Grillo Cloud. En ese caso se ocultan los nombres de ubicación y las posiciones GPS, y la altitud se redondea a 100 m.

**Actualidad.** Los datos pueden ir unos segundos por detrás de Grillo Cloud.

## Límites

Cada clave puede hacer 60 solicitudes por minuto, con ráfagas de hasta 20. Por encima del límite, la API responde `429 rate_limited` con un encabezado `Retry-After` que indica los segundos que hay que esperar.

Una consulta que tarda demasiado se detiene y recibe `503 timeout`. Reduzca el intervalo de tiempo o el tamaño de página y vuelva a intentarlo.

## Errores

Los errores tienen un código y un mensaje:

```json
{
  "error": {
    "code": "invalid_range",
    "message": "The range can be at most 7 days. Page through longer periods."
  }
}
```

| Estado | Código | Significado |
|---|---|---|
| 400 | `invalid_parameter`, `invalid_range` | Un parámetro es incorrecto. El mensaje indica cuál |
| 401 | `unauthorized` | La clave falta, está mal formada o fue revocada |
| 404 | `not_found` | No se encontró en este proyecto |
| 429 | `rate_limited` | Demasiadas solicitudes. Espere `Retry-After` segundos |
| 503 | `timeout` | La consulta tardó demasiado |
| 500 | `internal_error` | Algo falló en Grillo. Vuelva a intentarlo y, si persiste, contacte con el soporte |

## Endpoints

Todos los endpoints usan `GET`.

| Endpoint | Devuelve |
|---|---|
| `/v1/project` | El proyecto al que pertenece la clave |
| `/v1/sensors` | Los sensores del proyecto con su estado actual |
| `/v1/sensors/{id}` | Un sensor |
| `/v1/sensors/{id}/soh` | Los reportes de estado de un sensor |
| `/v1/events` | Los sismos detectados |
| `/v1/events/{id}` | Un sismo con todas las soluciones emitidas para él |
| `/v1/triggers` | Los registros disparados |

### Proyecto

`GET /v1/project`

```json
{
  "id": "…",
  "name": "Riverside Tower",
  "network_code": "GR",
  "sensor_count": 6,
  "location_masked": false,
  "api_key_id": "…"
}
```

### Sensores

`GET /v1/sensors` enumera los sensores ordenados por código de estación, paginados con `limit` y `offset`. `GET /v1/sensors/{id}` devuelve uno.

```json
{
  "device_id": "9C139EAE2360",
  "station": "TWR01",
  "network": "GR",
  "sensor_type": "grillo-pulse",
  "firmware": "1.0.14",
  "status": "online",
  "last_seen": "2026-10-12T14:30:05Z",
  "location": {
    "latitude": 51.5072,
    "longitude": -0.1276,
    "elevation_m": 42,
    "name": "Level 12, east core",
    "masked": false
  },
  "power": { "battery_volts": null, "charging": null, "source": "DC" },
  "connectivity": { "type": "cell", "signal_strength": -71 }
}
```

- `status` es `online` si el sensor envió un reporte en los últimos 150 segundos, como en Grillo Cloud.
- `connectivity.type` es `wifi`, `cell` o `none`.
- `signal_strength` está en dBm cuando es negativo, y en porcentaje en los demás casos.

### Reportes de estado de los sensores

`GET /v1/sensors/{id}/soh`

| Parámetro | Significado |
|---|---|
| `from` | Inicio del intervalo, excluido. Por defecto, 24 horas antes de `to` |
| `to` | Fin del intervalo, incluido. Por defecto, ahora |
| `limit` | Reportes por respuesta, 1–5000. 1000 por defecto |

El intervalo puede abarcar como máximo 7 días. Los reportes van del más antiguo al más reciente. Cuando quedan más reportes, se rellena `next_from`: vuelva a solicitar con `from` igual a `next_from` y el mismo `to`. Cuando `next_from` es `null`, ya los tiene todos.

```json
{
  "device_id": "9C139EAE2360",
  "station": "TWR01",
  "from": "2026-10-11T14:30:00Z",
  "to": "2026-10-12T14:30:00Z",
  "next_from": null,
  "data": [
    {
      "timestamp": "2026-10-11T14:30:28Z",
      "received_at": "2026-10-11T14:30:28Z",
      "firmware": "1.0.14",
      "power_source": "DC",
      "connection_type": "cell",
      "signal_strength": -71,
      "uptime_s": 86400,
      "reboot_reason": "normal",
      "clock_quality": "synced",
      "sync_age_s": 120,
      "data_tx_bytes": 1048576,
      "data_rx_bytes": 65536
    }
  ]
}
```

Cada reporte también puede incluir `battery_volts`, `charging`, `temperature_c`, `free_heap_bytes`, `buffer_usage_pct` y la posición GPS. Un campo que el sensor no reporta es `null`.

- `timestamp` es la hora del sensor para el reporte; `received_at` es cuándo lo recibió Grillo.
- `data_tx_bytes` y `data_rx_bytes` cuentan los datos enviados y recibidos por el sensor desde su último arranque. No incluyen la sobrecarga de red, así que son menores que el consumo que factura su operador móvil.

### Eventos

`GET /v1/events` enumera los sismos detectados para el proyecto, el más reciente primero. Los eventos requieren un plan con [detección de sismos](/es/events).

| Parámetro | Significado |
|---|---|
| `from`, `to` | Emitidos a partir de `from` y hasta `to`, ambos incluidos |
| `min_magnitude` | Magnitud mínima que se incluye |
| `bbox` | Epicentro dentro de `min_lon,min_lat,max_lon,max_lat`, por ejemplo `-74.5,17.9,-71.6,20.1` |
| `order` | `desc` (por defecto) o `asc` |
| `limit`, `offset` | Paginación |

```json
{
  "id": "…",
  "issued_at": "2026-10-07T03:12:44Z",
  "magnitude": 3.6,
  "origin": {
    "id": "…",
    "latitude": 18.52,
    "longitude": -72.31,
    "depth": 10.2,
    "origin_time": 1791342750.4,
    "issued_at": 1791342764.1
  },
  "station_count": 5,
  "pick_stations": ["HT012", "HT014", "HT020", "HT031", "HT033"]
}
```

`origin` es la ubicación más reciente. Su `depth` está en kilómetros, y sus horas en segundos Unix.

`GET /v1/events/{id}` devuelve un evento con todas las soluciones emitidas para él: `origins`, `magnitudes`, `picks`, `amplitudes` y `descriptions`.

### Disparos

`GET /v1/triggers` enumera los [disparos](/es/dashboard/triggers), el más reciente primero.

| Parámetro | Significado |
|---|---|
| `from`, `to` | Iniciados a partir de `from` y hasta `to`, ambos incluidos |
| `device_id` | Solo los disparos de este sensor |
| `order` | `desc` (por defecto) o `asc` |
| `limit`, `offset` | Paginación |

```json
{
  "id": 4182,
  "device_id": "9C139EAE2360",
  "station": "TWR01",
  "location_name": "Level 12, east core",
  "start_time": "2026-10-12T13:55:46Z",
  "end_time": "2026-10-12T13:57:49Z",
  "peak_time": "2026-10-12T13:56:46Z",
  "pga_horizontal_mg": 273.8,
  "pga_hne_mg": 201.5,
  "pga_hnn_mg": 186.2,
  "pga_hnz_mg": 95.4,
  "pgv_ehz_mm_s": 12.7,
  "peak_ehz_counts": 1843021,
  "peak_hz": 7.8,
  "status": "closed"
}
```

- Las aceleraciones están en mg y la velocidad en mm/s, medidas tras filtrar entre 0,5 y 25 Hz.
- `status` es `open` mientras el sensor sigue registrando, y luego `closed`. Los valores de un disparo abierto aún pueden cambiar.
- `station` es `null` si el sensor se ha trasladado desde entonces a otro proyecto.

## Ejemplo: consultar periódicamente los disparos nuevos

Este script comprueba cada minuto los disparos que han terminado y muestra cada uno una sola vez.

```python
import time
from datetime import datetime, timedelta, timezone

import requests

API = "https://api.grillo.io/v1"
HEADERS = {"Authorization": "Bearer grillo_sk_..."}
seen = set()

while True:
    since = datetime.now(timezone.utc) - timedelta(hours=1)
    r = requests.get(f"{API}/triggers", headers=HEADERS,
                     params={"from": since.isoformat(), "order": "asc", "limit": 500})
    if r.status_code == 429:
        time.sleep(int(r.headers.get("Retry-After", "5")))
        continue
    r.raise_for_status()
    for t in r.json()["data"]:
        if t["status"] == "closed" and t["id"] not in seen:
            seen.add(t["id"])
            print(t["station"], t["peak_time"], t["pga_horizontal_mg"], "mg")
    time.sleep(60)
```

Mira una hora hacia atrás en cada solicitud, así que un disparo que aún estaba `open` en una solicitud se recoge cuando se cierra.
