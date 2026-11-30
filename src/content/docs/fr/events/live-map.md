---
title: Carte en direct
---

**Live** est la première page que vous voyez après vous être connecté. Elle affiche vos stations sur une carte, ainsi que la détection des séismes en temps réel : quelles stations captent les ondes, où se trouve le séisme et dans combien de temps les secousses atteignent les localités proches. Vous pouvez aussi [rejouer un événement passé](#rejouer-un-événement-passé) dans la même vue.

![La carte Live : stations en losanges, trois allumées par des pointés, avec le statut, l'événement en cours, la latence et les pointés récents dans le panneau latéral](/img/screenshots/cloud/live-map.png)

Sur un téléphone, la carte s'affiche en premier et les panneaux suivent en dessous.

## La carte

- Les **stations** sous forme de losanges : **online** (en ligne), **late** (données arrivant en retard) ou **offline** (hors ligne, losange vide). La **Legend** compte chaque catégorie.
- Une station qui a **pointé** les ondes s'allume pendant 30 secondes, avec un éclair au moment de la détection.
- Les épicentres récents, dimensionnés et colorés selon la magnitude. Sélectionnez-en un pour l'afficher dans le panneau ; des lignes le relient aux stations qui l'ont détecté.
- Pendant un événement : l'épicentre qui pulse, les fronts d'**onde P** et d'**onde S** qui s'étendent, et les zones où la terre **tremble en ce moment**.
- Les failles et les noms de lieux sur le fond de carte.

Les propriétaires, les administrateurs et les membres peuvent sélectionner une station pour ouvrir sa [page de capteur](/fr/dashboard/sensors/sensor-details).

L'horloge dans le coin donne l'heure de Grillo en UTC. La pastille de connexion dans la barre de menu indique si la page reçoit des données en direct ; si elle affiche **Reconnecting** ou **Offline** longtemps, actualisez la page.

## Le panneau latéral

Le statut en haut indique ce que fait la détection :

| Statut | Signification |
|---|---|
| **Monitoring** | Aucun séisme en ce moment, par exemple **Monitoring 14 of 15 stations** |
| **Detecting** | Des stations ont pointé des ondes au cours des 30 dernières secondes et Grillo localise l'événement |
| **Event located** | L'événement a une localisation. La ligne en dessous indique quand il a été localisé et quand l'alerte est partie, en secondes après l'origine (**T+**) |

La grande horloge compte les secondes **T+** depuis l'origine du séisme. Une fois un événement localisé, le panneau affiche sa **Magnitude** (**pending** tant qu'elle n'est pas estimée), sa **Depth** et son **Epicentre**, ainsi qu'un tableau des localités proches :

| Colonne | Signification |
|---|---|
| **Place** | Une ville ou un village près de l'épicentre, dans l'ordre d'arrivée des secousses |
| **Intensity** | Les secousses attendues à cet endroit : **Severe**, **Heavy**, **Moderate**, **Light** ou **Minor** |
| **Shaking in** | Secondes avant l'arrivée de l'onde S, celle des fortes secousses ; **shaking** une fois qu'elle est arrivée ; **no warning** là où elle est arrivée avant l'alerte |

Le journal d'événements en dessous liste chaque pointé, la localisation et les arrivées d'onde S au fur et à mesure.

**Sound** est désactivé par défaut. Activez-le pour un bip à chaque pointé et une tonalité lorsqu'un événement est localisé. Le navigateur mémorise ce choix.

Plus bas :

- **Current event** : la magnitude, le statut, l'origine, l'épicentre, la profondeur, le nombre de stations, la décision d'alerte et les arrivées de l'événement, avec **Event detail →** pour ouvrir sa [page](/fr/events/event-details)
- **Pipeline latency** : la durée de chaque étape, de l'échantillon du capteur au pointé, à l'événement et à l'alerte
- **Earthquakes now** : les événements des 15 dernières minutes. S'il n'y en a aucun, des liens mènent au dernier et à **all events**
- **Recent picks** : les derniers pointés sur l'ensemble de vos stations

## Rejouer un événement passé

Sélectionnez **▶ Replay** sur un événement dans [Events](/fr/events/event-catalog) ou sur sa [page de détails](/fr/events/event-details). La page Live rejoue alors l'événement tel qu'il a été publié : les pointés qui s'allument, chaque révision de la localisation, la décision d'alerte, les fronts d'onde et le compte à rebours des localités.

Une barre au-dessus de la carte affiche **Replay · not live**. Elle permet de :

- Lancer (**Play**), mettre en pause (**Pause**) ou rejouer (**Again**)
- Choisir la vitesse **1×** ou **2×**
- Faire glisser la chronologie à n'importe quel moment. Le repère **quake** marque l'heure d'origine, le repère **alert** le moment où l'alerte est partie
- Revenir à la vue en direct avec **Back to live**

Un rejeu s'exécute uniquement dans votre navigateur. Rien n'est envoyé et aucune alerte ne part.

## Limites

La carte en direct est une vue de surveillance pour votre équipe, pas un service d'alerte public. Les alertes se configurent séparément ; voir [Alertes sismiques](/fr/events/earthquake-alerts). Voir [Alerte sismique précoce](/fr/concepts/earthquake-early-warning) pour savoir quel délai d'alerte est physiquement possible.
