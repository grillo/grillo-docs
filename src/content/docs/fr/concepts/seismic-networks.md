---
title: Réseaux sismiques
---

Un réseau sismique combine les observations de plusieurs stations pour détecter, localiser et caractériser les séismes sur une zone.

## Pourquoi plusieurs stations comptent

Une station seule peut enregistrer le mouvement du sol, mais une forme d'onde unique ne permet normalement pas de déterminer une origine unique du séisme. Un réseau compare les heures d'arrivée et les amplitudes entre les stations.

Plusieurs stations aident un système de traitement à :

- Distinguer le bruit local des signaux observés sur toute une zone
- Associer des arrivées au même séisme
- Estimer l'heure d'origine, la latitude, la longitude et la profondeur
- Estimer la magnitude à partir de mesures prises à différentes distances
- Continuer à fonctionner lorsque des stations ou des liaisons tombent en panne

Davantage de stations ne donne pas automatiquement de meilleurs résultats. Le bruit du site, l'horodatage, l'étalonnage, la disponibilité, la télémétrie et la répartition géographique influent tous sur les performances du réseau.

## Géométrie du réseau

Les stations doivent offrir une couverture utile autour des séismes et des biens à surveiller. Un réseau concentré d'un seul côté d'un événement contraint généralement moins bien sa localisation que des stations réparties tout autour.

La conception dépend de l'objectif :

- **Le catalogage régional** privilégie une couverture géographique large et stable.
- **Les études de sismicité locale** exigent souvent un espacement plus serré des stations autour d'une zone cible.
- **L'alerte sismique précoce** privilégie la détection rapide près des régions sources probables et une diffusion fiable vers les zones exposées.
- **La surveillance des structures** place les instruments en fonction de la structure et de la question technique, et pas seulement de la géométrie régionale.

Il n'existe ni espacement universel ni nombre minimal de stations. La géométrie appropriée dépend de la taille et de la profondeur attendues des événements, de l'atténuation, de la géologie locale, du bruit ambiant, de la sensibilité des capteurs et de la méthode de traitement. Faites valider une conception par un sismologue ou un ingénieur réseau.

## Diversité des stations

Un réseau peut combiner différents instruments :

- Des sismomètres large bande pour les mouvements faibles et lointains
- Des géophones à courte période pour les signaux locaux et régionaux
- Des accéléromètres de mouvement fort pour les secousses plus importantes
- Des stations à double capteur comme Grillo Pulse
- Des stations de mouvement fort à bas coût comme Grillo One, utiles pour densifier un réseau là où une alimentation et une connexion réseau existent déjà

Les réseaux mixtes peuvent étendre la plage dynamique et la couverture, mais le traitement nécessite des métadonnées de station, des noms de canal, des fréquences d'échantillonnage, une orientation, un horodatage et une réponse d'instrument corrects.

## Exploiter un réseau

Une exploitation fiable demande plus que l'installation du matériel :

1. Tenez à jour des coordonnées, des altitudes et des identifiants de station exacts.
2. Surveillez la disponibilité, l'horodatage, la connectivité et la complétude des données des stations.
3. Établissez une référence de bruit après l'installation.
4. Consignez les changements de matériel, de firmware, d'orientation et de site.
5. Analysez les coupures corrélées et les variations des performances de détection.
6. Testez tout le chemin, du capteur au traitement des événements et à la diffusion des alertes.

Dans Grillo Cloud, chaque projet a un code de réseau FDSN, et les capteurs associés appartiennent au projet. Ce regroupement administratif aide à délimiter l'accès et le traitement, mais il ne garantit pas à lui seul une géométrie scientifiquement adéquate.

## Pour aller plus loin

- [USGS : Monitoring Earthquakes](https://www.usgs.gov/programs/earthquake-hazards/monitoring-earthquakes)
- [EarthScope Consortium : Seismic Instrumentation](https://www.earthscope.org/education-and-outreach/instrumentation/)
- [Codes de réseau et de station dans Grillo Cloud](/fr/dashboard/networks/creating-network)
- [Emplacement des capteurs](/fr/concepts/sensor-placement)
- [Qualité des données](/fr/concepts/data-quality)
