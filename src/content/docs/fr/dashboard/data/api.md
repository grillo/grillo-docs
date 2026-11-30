---
title: Data API
---

La Data API de Grillo Cloud donne à vos propres logiciels un accès en lecture seule aux capteurs, rapports d'état, événements sismiques et déclenchements d'un projet. Utilisez-la pour alimenter un système de gestion technique du bâtiment, un SCADA, un rapport ou votre propre tableau de bord.

- URL de base : `https://api.grillo.io`
- Chaque réponse est au format JSON.
- L'API lit les données ; elle ne peut rien modifier dans votre projet.
- La description OpenAPI 3.1 complète se trouve à [`https://api.grillo.io/v1/openapi.yaml`](https://api.grillo.io/v1/openapi.yaml). Elle ne nécessite pas de clé.

L'API fait partie du [forfait](/fr/dashboard/plans) Enterprise. Pour les données de formes d'onde, [téléchargez-les](/fr/dashboard/data/waveforms#télécharger-les-formes-donde) depuis **Waveforms** dans Grillo Cloud.

## Obtenir une clé d'API

Sur un projet Enterprise, [contactez le support Grillo](/fr/support/contact) en indiquant le nom de votre projet et l'usage de la clé, par exemple « Partner SCADA ». Grillo émet la clé et vous l'envoie.

- Chaque clé lit un seul projet.
- Un projet peut avoir jusqu'à 10 clés actives. Utilisez une clé distincte pour chaque système, afin de pouvoir en révoquer une sans affecter les autres.
- Grillo ne conserve qu'une empreinte de la clé ; une clé perdue ne peut donc pas être récupérée. Demandez-en une nouvelle.
- Pour révoquer une clé, contactez le support Grillo. Tout ce qui l'utilise cesse de fonctionner en quelques secondes.

Ne mettez pas les clés dans des pages web, des applications ou un gestionnaire de code source. Toute personne disposant de la clé peut lire les données du projet.

## Authentification

Envoyez la clé dans l'en-tête `Authorization` :

```bash
curl -H "Authorization: Bearer grillo_sk_..." https://api.grillo.io/v1/project
```

Les clés commencent par `grillo_sk_`. Une clé absente, mal formée ou révoquée reçoit `401 unauthorized`.

## Conventions

**Les heures** sont au format RFC 3339 en UTC, par exemple `2026-10-12T14:30:00Z`. Les paramètres de requête acceptent aussi une simple date, comme `2026-10-12`, qui signifie minuit UTC.

**Les listes** sont paginées avec `limit` (1–500, 100 par défaut) et `offset` (0 par défaut). Les réponses incluent le total :

```json
{
  "data": [ ... ],
  "total": 142,
  "limit": 100,
  "offset": 0
}
```

**Les capteurs** peuvent être désignés par leur Device ID (`9C139EAE2360`) ou leur code de station (`HT012`).

**Emplacements.** Si le masquage de l'emplacement est activé sur votre projet, les positions des capteurs sont à 500–1000 m du site réel, comme dans Grillo Cloud. Les noms d'emplacement et les positions GPS sont alors retenus, et l'altitude est arrondie à 100 m.

**Fraîcheur.** Les données peuvent avoir quelques secondes de retard sur Grillo Cloud.

## Limites

Chaque clé peut effectuer 60 requêtes par minute, avec des pics jusqu'à 20. Au-delà de la limite, l'API répond `429 rate_limited` avec un en-tête `Retry-After` indiquant le nombre de secondes à attendre.

Une requête qui dure trop longtemps est arrêtée et reçoit `503 timeout`. Réduisez la période ou la taille de page et réessayez.

## Erreurs

Les erreurs ont un code et un message :

```json
{
  "error": {
    "code": "invalid_range",
    "message": "The range can be at most 7 days. Page through longer periods."
  }
}
```

| Statut | Code | Signification |
|---|---|---|
| 400 | `invalid_parameter`, `invalid_range` | Un paramètre est incorrect. Le message indique lequel |
| 401 | `unauthorized` | La clé est absente, mal formée ou révoquée |
| 404 | `not_found` | Introuvable dans ce projet |
| 429 | `rate_limited` | Trop de requêtes. Attendez `Retry-After` secondes |
| 503 | `timeout` | La requête a pris trop de temps |
| 500 | `internal_error` | Un problème est survenu chez Grillo. Réessayez, puis contactez le support |

## Points de terminaison

Tous les points de terminaison utilisent `GET`.

| Point de terminaison | Renvoie |
|---|---|
| `/v1/project` | Le projet auquel appartient la clé |
| `/v1/sensors` | Les capteurs du projet avec leur statut actuel |
| `/v1/sensors/{id}` | Un capteur |
| `/v1/sensors/{id}/soh` | Les rapports d'état d'un capteur |
| `/v1/events` | Les séismes détectés |
| `/v1/events/{id}` | Un séisme avec toutes les solutions émises pour lui |
| `/v1/triggers` | Les enregistrements déclenchés |

### Projet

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

### Capteurs

`GET /v1/sensors` liste les capteurs triés par code de station, paginés avec `limit` et `offset`. `GET /v1/sensors/{id}` en renvoie un.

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

- `status` vaut `online` si le capteur a envoyé un rapport au cours des 150 dernières secondes, comme dans Grillo Cloud.
- `connectivity.type` vaut `wifi`, `cell` ou `none`.
- `signal_strength` est en dBm lorsqu'il est négatif, et en pourcentage sinon.

### Rapports d'état des capteurs

`GET /v1/sensors/{id}/soh`

| Paramètre | Signification |
|---|---|
| `from` | Début de la période, exclu. Par défaut, 24 heures avant `to` |
| `to` | Fin de la période, incluse. Par défaut, maintenant |
| `limit` | Rapports par réponse, 1–5000. 1000 par défaut |

La période peut couvrir au plus 7 jours. Les rapports sont classés du plus ancien au plus récent. S'il reste des rapports, `next_from` est renseigné : refaites la requête avec `from` égal à `next_from` et le même `to`. Lorsque `next_from` vaut `null`, vous les avez tous.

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

Chaque rapport peut aussi inclure `battery_volts`, `charging`, `temperature_c`, `free_heap_bytes`, `buffer_usage_pct` et la position GPS. Un champ que le capteur ne renseigne pas vaut `null`.

- `timestamp` est l'heure du capteur pour le rapport ; `received_at` est le moment où Grillo l'a reçu.
- `data_tx_bytes` et `data_rx_bytes` comptent les données envoyées et reçues par le capteur depuis son dernier démarrage. Ils n'incluent pas la surcharge réseau, et sont donc inférieurs à la consommation facturée par votre opérateur mobile.

### Événements

`GET /v1/events` liste les séismes détectés pour le projet, les plus récents en premier. Les événements nécessitent un forfait avec [détection des séismes](/fr/events).

| Paramètre | Signification |
|---|---|
| `from`, `to` | Émis à partir de `from` et jusqu'à `to` inclus |
| `min_magnitude` | Plus petite magnitude à inclure |
| `bbox` | Épicentre dans `min_lon,min_lat,max_lon,max_lat`, par exemple `-74.5,17.9,-71.6,20.1` |
| `order` | `desc` (par défaut) ou `asc` |
| `limit`, `offset` | Pagination |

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

`origin` est la localisation la plus récente. Sa `depth` est en kilomètres, et ses heures sont en secondes Unix.

`GET /v1/events/{id}` renvoie un événement avec toutes les solutions émises pour lui : `origins`, `magnitudes`, `picks`, `amplitudes` et `descriptions`.

### Déclenchements

`GET /v1/triggers` liste les [déclenchements](/fr/dashboard/triggers), les plus récents en premier.

| Paramètre | Signification |
|---|---|
| `from`, `to` | Commencés à partir de `from` et jusqu'à `to` inclus |
| `device_id` | Uniquement les déclenchements de ce capteur |
| `order` | `desc` (par défaut) ou `asc` |
| `limit`, `offset` | Pagination |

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

- Les accélérations sont en mg et la vitesse en mm/s, mesurées après un filtrage de 0,5 à 25 Hz.
- `status` vaut `open` tant que le capteur enregistre encore, puis `closed`. Les valeurs d'un déclenchement ouvert peuvent encore changer.
- `station` vaut `null` si le capteur a depuis été déplacé vers un autre projet.

## Exemple : interroger régulièrement les nouveaux déclenchements

Ce script vérifie chaque minute les déclenchements terminés, et affiche chacun une seule fois.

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

Il remonte une heure en arrière à chaque requête, de sorte qu'un déclenchement encore `open` lors d'une requête est récupéré une fois clos.
