---
title: Formes d'onde
---

Ouvrez **Waveforms** pour examiner les données enregistrées par vos capteurs et les télécharger. Cet onglet se trouve dans la barre de menus avec les [forfaits](/fr/dashboard/plans) Seismic, Enterprise et Structural, pour les propriétaires, administrateurs et membres du projet.

<video controls preload="metadata" poster="/videos/dashboard/waveforms.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/waveforms.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.es.vtt" srclang="es" label="Español" />
</video>

*Formes d'onde, 41 s, sur des données d'exemple : choisir une station et ses composantes, changer la durée, zoomer et se déplacer, avancer dans le temps, et télécharger. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

![La page Waveforms affichant une fenêtre d'une minute sur les trois canaux d'une station à l'arrivée d'un petit séisme, avec le sélecteur de station et de canaux, les boutons de durée, l'heure de fin et Download](/img/screenshots/cloud/waveforms.png)

Les projets qui [envoient leurs données vers leur propre serveur](/fr/dashboard/data/data-server), comme ceux du forfait Network, n'ont pas de formes d'onde dans Grillo Cloud.

## Afficher les formes d'onde

1. Choisissez une station dans la liste.
2. Choisissez ses canaux, par exemple `HNZ`, `HNN` et `HNE` pour l'accéléromètre et `EHZ` pour le géophone. Chaque canal a son propre graphique.
3. Choisissez une durée : **10 s**, **1 min**, **10 min**, **1 h**, **6 h**, **1 d**, **7 d** ou **30 d**.

Déplacez-vous dans les données :

- **Zoomez** avec la molette de la souris, un pincement, ou **+** et **−**.
- **Faites défiler** en faisant glisser le graphique, ou avec **←** et **→**.
- **Now** saute aux données les plus récentes. **End (UTC)** fixe la fin de la fenêtre à l'heure de votre choix.

L'adresse dans votre navigateur conserve la station, les canaux et la fenêtre ; vous pouvez donc mettre une vue en favori ou la partager avec vos collègues.

Les longues durées affichent l'étendue du signal dans chaque pixel ; zoomez pour voir chaque échantillon.

Si la fenêtre ne contient aucune donnée, la page l'indique, par exemple **No data from HT.LEOG between … and …**, avec **Jump to latest data** pour aller aux dernières données de la station. Si seuls certains canaux sont vides, une ligne les nomme.

Vous pouvez aussi ouvrir Waveforms depuis un [événement de secousse](/fr/dashboard/triggers#formes-donde) avec **Open in Waveforms →**.

## Télécharger les formes d'onde

Sélectionnez **Download** sur la page Waveforms pour télécharger la station, les canaux et la fenêtre affichés. Le même téléchargement se trouve sur la [page d'un événement](/fr/events/event-details#rejouer-et-télécharger) et sur la [page d'un événement de secousse](/fr/dashboard/triggers#formes-donde), pour toutes les stations concernées.

La boîte de dialogue de téléchargement affiche :

- **Format** : **miniSEED** (par défaut) ou **CSV**
- Les **Stations**, **Channels** et la **Window** du fichier
- **Size** : une estimation avant le téléchargement
- **File** : le nom du fichier, par exemple `HT.2354_2026-11-18T005400Z_10min.mseed`

Sélectionnez **Download**. Le fichier se télécharge immédiatement, avec la progression affichée. Pour l'arrêter, sélectionnez **Cancel download**.

### Formats

- **miniSEED** : miniSEED 2 (Steim2), tous les canaux dans un seul fichier, tels qu'enregistrés et coupés à la fenêtre. S'ouvre dans ObsPy, SeisComP, SAC, Swarm et la plupart des outils de sismologie.
- **CSV** : une ligne par échantillon, avec l'heure (UTC, en microsecondes), le réseau, la station, la localisation, le canal, les counts bruts, et la valeur en unités physiques lorsque l'échelle du canal est connue. Le géophone (`EHZ`) n'a une valeur que pour les données récentes dont le capteur a confirmé l'échelle depuis son dernier redémarrage ; sinon la valeur est vide.

### Limites

| Limite | miniSEED | CSV |
|---|---|---|
| Fenêtre la plus longue | 24 heures | 1 heure |
| Canaux × heures dans un fichier | 96, par exemple 4 canaux sur 24 heures | 4, par exemple 4 canaux sur 1 heure |

- Un seul téléchargement à la fois par personne. **Another download is running. Wait for it to finish.** signifie que le vôtre n'est pas terminé.
- Au plus 20 téléchargements par heure et par personne.
- Au plus 2 Go par jour et par projet, comptés en jours UTC.

Une fenêtre qui dépasse une limite en indique la raison, et **Download** reste désactivé tant que vous ne l'avez pas raccourcie. Lorsqu'une limite est atteinte, la boîte de dialogue indique quand vous pourrez réessayer.

## Données continues et formats standard

Pour disposer des données de vos capteurs en direct sur vos propres systèmes, voir [Envoyer les données vers votre propre serveur](/fr/dashboard/data/data-server).
