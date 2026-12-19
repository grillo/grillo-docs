---
title: Qualité des données sismiques
sidebar:
  label: Qualité des données
---

La qualité des données indique si un enregistrement est complet, correctement horodaté, correctement identifié et adapté à l'usage prévu. Une forme d'onde peut paraître propre tout en ayant un horodatage ou des métadonnées incorrects.

## Dimensions de la qualité

| Dimension | Questions à se poser |
|---|---|
| Complétude | Les échantillons attendus sont-ils présents, sans lacunes ni doublons inexpliqués ? |
| Horodatage | Les horodatages sont-ils synchronisés, monotones et assez précis pour l'application ? |
| Bruit | Peut-on distinguer les signaux recherchés du bruit ambiant et du bruit de l'instrument ? |
| Étalonnage | Les counts peuvent-ils être convertis en unités physiques à l'aide d'une réponse connue ? |
| Orientation | Les axes des canaux et la mise à niveau du capteur sont-ils correctement documentés ? |
| Métadonnées | Le réseau, la station, l'emplacement, les coordonnées, l'altitude et la fréquence d'échantillonnage sont-ils corrects ? |
| Plage dynamique | Le canal résout-il les mouvements faibles sans écrêter les mouvements forts ? |

La qualité dépend de l'application. Un canal utile pour les fortes secousses locales peut être trop bruité pour de petits événements lointains, tandis qu'un géophone sensible peut écrêter un mouvement qu'un accéléromètre enregistre correctement.

## Sources de bruit courantes

### Environnementales

- Le vent et les variations de pression
- Les microséismes d'origine océanique
- La pluie et l'écoulement de l'eau
- Les variations de température
- Les animaux et la végétation en contact avec l'installation

### Activité humaine

- La circulation routière et ferroviaire
- Les machines, la climatisation et la ventilation, les pompes et les groupes électrogènes
- Les chantiers
- Les pas, les portes et les manipulations

### Artefacts d'installation et du système

- Une fixation desserrée ou souple
- Une mise à niveau ou une orientation incorrecte
- Le mouvement ou la tension des câbles
- Les interférences électriques ou une mauvaise mise à la terre
- Les coupures réseau et les débordements de file d'attente
- Les sauts d'horloge, la dérive ou la perte de synchronisation
- Une fréquence d'échantillonnage ou des métadonnées de station incorrectes

## Établir une référence

Après l'installation, recueillez suffisamment de périodes calmes et actives pour représenter le comportement normal du site. Conservez :

- Des tracés de formes d'onde représentatifs
- La complétude des données
- Les spectres de bruit ou la densité spectrale de puissance, si disponibles
- L'état de la source de temps
- Les variations journalières et hebdomadaires habituelles
- Les horaires connus des machines et l'activité du site

Une référence facilite la détection des changements ultérieurs. Comparez une station à son propre historique ainsi qu'aux stations voisines ; il ne faut pas supposer que deux sites ont un bruit identique.

## Diagnostiquer un problème

### Lacunes dans les données

Vérifiez l'alimentation, la durée de fonctionnement de l'appareil, la connectivité locale, l'ingestion côté serveur, et si des données en file d'attente ont été perdues. Déterminez si le capteur a cessé d'échantillonner ou seulement de transmettre.

### Pics ou sauts

Vérifiez les manipulations, les fixations desserrées, les chocs sur les câbles, les événements d'alimentation, les corrections d'horloge et les activités impulsives à proximité. Comparez le même horodatage sur les stations voisines.

### Bruit élevé ou périodique

Comparez le moment avec les machines, la circulation, la météo et l'occupation. Examinez les spectres pour repérer des fréquences stables et des harmoniques. Déplacez ou isolez la source lorsque c'est possible plutôt que de filtrer à l'aveugle.

### Écrêtage ou signaux à sommet plat

Vérifiez la plage du canal, le gain, l'orientation du capteur et l'installation. Les échantillons écrêtés ne peuvent pas être récupérés par un traitement ultérieur.

### Anomalies d'horodatage

Comparez les heures d'arrivée entre les stations et examinez la télémétrie de la source de temps. La qualité de l'horodatage est essentielle pour l'association et la localisation, même lorsque les formes d'onde individuelles semblent correctes.

## Pratique du contrôle qualité

1. Surveillez en continu la complétude et l'horodatage.
2. Examinez le bruit et des exemples de formes d'onde à une fréquence adaptée au réseau.
3. Déclenchez des alertes sur les écarts significatifs par rapport à la référence de chaque station.
4. Consignez la maintenance et les changements de configuration.
5. Excluez ou sous-pondérez les canaux inadaptés lors du traitement plutôt que de masquer les problèmes.
6. Revalidez après un déplacement, une mise à jour du firmware, des travaux d'alimentation ou un changement d'antenne.

## Qualité des données avec les capteurs Grillo

- **Santé et disponibilité :** Grillo Cloud affiche pour chaque capteur son état en ligne, son dernier rapport, son signal, son alimentation et un [historique de connectivité](/fr/dashboard/sensors/sensor-details#connectivité) des interruptions et des redémarrages. Utilisez-le pour distinguer « le capteur s'est arrêté » de « le chemin des données s'est arrêté ».
- **Formes d'onde :** Grillo Cloud affiche une forme d'onde et un spectrogramme en direct, ainsi que les formes d'onde enregistrées avec leurs lacunes signalées. Vous pouvez [télécharger les échantillons](/fr/dashboard/data/waveforms) pour vos propres analyses.
- **Horodatage :** Grillo Pulse règle son horloge par GNSS ou par l'heure réseau (NTP), et Grillo One par l'heure réseau (NTP). Les données enregistrées dans les premières minutes après la mise sous tension, avant que l'horloge soit réglée, peuvent être mal horodatées.
- **Valeurs :** les formes d'onde dans Grillo Cloud sont des counts bruts, pas un mouvement du sol étalonné. Convertissez-les avec la réponse de l'instrument avant de comparer des amplitudes entre types de capteurs.

Pour des spectres étalonnés, des statistiques de complétude et une analyse détaillée de la qualité, utilisez votre propre logiciel sismologique sur les données téléchargées, ou [envoyez les données à votre propre serveur](/fr/dashboard/data/data-server).

## Pour aller plus loin

- [EarthScope : MUSTANG Quality Assurance](https://service.iris.edu/mustang/)
- [Emplacement des capteurs](/fr/concepts/sensor-placement)
- [Dépannage de Pulse](/fr/hardware/grillo-pulse/troubleshooting)
- [Dépannage de Grillo One](/fr/hardware/grillo-one/setup#dépannage)
