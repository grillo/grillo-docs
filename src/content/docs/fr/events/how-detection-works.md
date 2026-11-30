---
title: Fonctionnement de la détection des séismes
sidebar:
  label: Fonctionnement de la détection
---

Grillo Cloud reçoit les formes d'onde sismiques de vos capteurs, pointe les arrivées candidates à chaque station, associe les pointés de plusieurs stations à un même séisme, et inscrit l'événement obtenu au catalogue dans Grillo Cloud.

```text
Formes d'onde des capteurs
      ↓
Pointé : chaque canal est surveillé pour détecter une hausse soudaine d'énergie
      ↓
Association : les pointés d'onde P de plusieurs stations sont regroupés en un séisme
      ↓
Localisation et taille : heure d'origine, latitude, longitude, profondeur et magnitude
      ↓
Catalogue d'événements, carte en direct et alertes
```

## Les étapes

**Pointé.** Grillo Cloud surveille chaque canal de capteur pour repérer l'arrivée soudaine d'une onde sismique et enregistre son heure d'arrivée. C'est ce qu'on appelle un **pointé**.

**Association.** Grillo Cloud regroupe les pointés de différentes stations qui correspondent à un même séisme. Un événement est publié, au catalogue et sur la carte en direct, dès qu'au moins **4 stations** l'ont détecté. Seules les stations en ligne comptent.

**Localisation et magnitude.** Grillo Cloud estime où et quand le séisme a commencé, sa profondeur et sa magnitude. La magnitude est estimée rapidement à partir des premières secondes de secousse ; considérez-la comme une estimation précoce.

**Mises à jour.** Un événement s'affine à mesure que d'autres stations le signalent. Il est d'abord publié comme **preliminary**, devient **confirmed** quand d'autres stations concordent, et **final** environ une minute après le dernier changement de sa localisation. Chaque mise à jour est une nouvelle révision. Un événement qui s'avère ne pas être un séisme est **withdrawn** (retiré).

**Alertes.** Pour chaque révision, Grillo décide si l'événement justifie une alerte. Votre projet choisit où vont les alertes et à partir de quelle magnitude ; voir [Alertes sismiques](/fr/events/earthquake-alerts).

## Pourquoi plusieurs stations sont nécessaires

Une seule station peut enregistrer un mouvement, mais ne peut normalement pas déterminer une localisation unique du séisme. L'association compare les heures d'arrivée entre des stations géographiquement séparées. La géométrie du réseau, la précision temporelle des stations, le bruit, les interruptions et la distance à la source influent tous sur le résultat.

## Estimations automatiques

Les événements détectés sont des résultats automatiques. Les estimations initiales peuvent être incomplètes ou inexactes, car :

- Seules les premières arrivées peuvent être disponibles.
- La couverture des stations peut être inégale.
- Le bruit peut ressembler à des arrivées sismiques.
- Le modèle de vitesse peut ne pas représenter parfaitement la géologie locale.
- Des capteurs ou des liaisons réseau peuvent être hors ligne.
- Des événements peuvent se chevaucher.

Utilisez un catalogue officiel révisé lorsqu'une solution révisée est requise.

## Limites de l'alerte précoce

Les communications électroniques sont plus rapides que les ondes sismiques destructrices, mais la détection et le traitement prennent tout de même du temps. Les lieux proches d'un séisme peuvent subir de fortes secousses avant qu'une alerte utile soit possible. Voir [Alerte sismique précoce](/fr/concepts/earthquake-early-warning).

## Configuration propre à chaque déploiement

Grillo configure la détection pour votre réseau : la région surveillée, les seuils de détection, les paramètres d'association et le modèle de vitesse. Si un canal de capteur est endommagé ou trop bruité, Grillo peut l'exclure de la détection tout en continuant à l'enregistrer. Ces paramètres ne sont pas modifiables dans Grillo Cloud ; [contactez le support Grillo](/fr/support/contact) pour demander une modification.
