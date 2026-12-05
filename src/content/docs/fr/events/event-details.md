---
title: Détails d'un événement
---

Sélectionnez un événement dans **Events**, sur la carte en direct ou sur la page **Alerts** pour ouvrir sa page. Le titre indique la magnitude et le lieu, avec le statut de l'événement, son Event ID et sa révision.

<video controls preload="metadata" poster="/videos/dashboard/event-details.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/event-details.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/event-details.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/event-details.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/event-details.es.vtt" srclang="es" label="Español" />
</video>

*La page d'un séisme, 48 s, sur des données d'exemple : la carte et les stations qui l'ont capté, l'origine et la magnitude, les signaux les plus proches, les arrivées, Rejouer et Télécharger. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

![La page d'un événement : carte avec des rayons vers les stations, origine, magnitudes, alerte, et formes d'onde des stations les plus proches](/img/screenshots/cloud/event-page.png)

Un événement importé de l'ancien Grillo Cloud porte la mention **old system**, avec une ligne indiquant sa provenance et, pour un événement issu du catalogue d'une autre agence comme l'USGS ou l'EMSC, un lien vers sa page sur ce catalogue.

Tout ce qui figure sur la page est une estimation automatique. Elle peut différer d'un catalogue révisé par une agence sismologique. Lorsqu'une nouvelle révision de l'événement arrive, la page se met à jour d'elle-même.

## Carte

L'épicentre et vos stations, avec une ligne de l'épicentre vers chaque station qui a détecté l'événement. Sélectionnez une station pour ouvrir sa [page de capteur](/fr/dashboard/sensors/sensor-details).

Quand l'événement a une [carte des secousses](/fr/events/shaking-maps), la carte est colorée selon l'intensité, avec ses isolignes et les stations utilisées, et les secousses les plus fortes sont indiquées en dessous. Sélectionnez **Shaking map** pour l'afficher ou la masquer.

## Origine

- **Time** : l'heure d'origine du séisme, en UTC
- **Epicentre** : latitude et longitude
- **Depth** : la profondeur en kilomètres
- **Method**, **Stations / phases** et **RMS residual** : comment la localisation a été calculée et dans quelle mesure les arrivées s'y ajustent
- **Created** et **Updated**

## Magnitudes

Chaque estimation de magnitude, avec son type, sa valeur, son incertitude et le nombre de stations utilisées. Celle que l'événement affiche est marquée ★. Une magnitude marquée **catalogue** provient du pic de l'onde S environ une minute après l'origine ; elle est conservée pour le catalogue et ne déclenche jamais d'alerte.

## Alerte

La décision d'alerte de Grillo pour l'événement et chacun de ses envois, avec le nombre de secondes après l'origine auquel chacun est parti. Pour l'alerte propre à votre projet, voir la [page Alerts](/fr/events/earthquake-alerts#la-page-alerts).

## Formes d'onde autour de l'événement

L'accélération verticale (`HNZ`) des 8 stations les plus proches qui ont détecté l'événement, avec l'origine et le pointé de chaque station marqués. Zoomez avec **+** et **−**.

Les propriétaires, les administrateurs et les membres voient les formes d'onde ; les lecteurs voient le reste de la page.

## Arrivées

Une ligne par arrivée utilisée pour la localisation : **Station**, **Channel**, **Phase**, **Onset (UTC)**, le temps **After origin**, la **Distance** et l'**Azimuth** depuis l'épicentre, le **Residual** (l'écart entre l'arrivée et la prédiction de la localisation ; au-delà de 0,5 s, il est mis en évidence) et son **Weight**.

## Rejouer et télécharger

- **▶ Replay** rejoue l'événement sur la [Carte en direct](/fr/events/live-map#rejouer-un-événement-passé) tel qu'il a été publié.
- **Download** ouvre la [boîte de dialogue de téléchargement](/fr/dashboard/data/waveforms#télécharger-les-formes-donde) pour les stations qui ont détecté l'événement, avec tous leurs canaux, de 10 secondes avant l'origine à 40 secondes après la dernière arrivée. Les propriétaires, les administrateurs et les membres peuvent télécharger.

`cloud.grillo.io/events/latest` ouvre l'événement le plus récent.

## Si les détails sont vides

- Un nouvel événement peut apparaître avant que tous ses détails soient disponibles. Rouvrez-le au bout d'une minute.
- Si les détails ne se chargent toujours pas, contactez le support en indiquant l'Event ID et l'heure de l'événement.
