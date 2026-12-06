---
title: Grillo Slide
---

Grillo Slide mesure les mouvements lents du sol sur les pentes. Un kit se compose d'une **base** et de jusqu'à huit **rovers**. Chaque rover indique de combien il s'est déplacé, en millimètres, par rapport à la base.

## Fonctionnement

- La **base** est installée sur un sol stable. C'est le point de référence et le lien du kit vers Internet, en LTE. Elle a besoin d'une carte SIM.
- Les **rovers** sont installés sur le terrain à surveiller. Ils communiquent avec la base par radio et n'ont pas besoin de carte SIM.
- Toutes les 6 heures (00:00, 06:00, 12:00 et 18:00 UTC), tous les appareils se réveillent. La base envoie les corrections GNSS aux rovers, chaque rover mesure sa position, et la base envoie les mesures. Puis tout se met en veille jusqu'au cycle suivant.
- Les rovers servent de relais les uns pour les autres : un rover n'a donc pas besoin d'une liaison directe avec la base. Une mesure peut passer par jusqu'à quatre sauts.
- Les appareils fonctionnent sur une batterie interne et disposent d'une entrée solaire pour la maintenir chargée.

```mermaid
flowchart TB
  C[Grillo Cloud]
  B[Base sur sol stable]:::accent
  subgraph slope [Rovers sur le terrain en mouvement]
    direction LR
    R1[Rover] ~~~ R2[Rover] ~~~ R3[Rover]
  end
  B -->|Mesures en LTE| C
  B -.->|Corrections GNSS| slope
  slope -->|Mesures par radio, jusqu'à 4 sauts| B
  classDef accent stroke-width:2px
```

Vous consultez les résultats dans Grillo Cloud sur [cloud.grillo.io](https://cloud.grillo.io), avec le [forfait Landslide](/fr/dashboard/landslide).

## Ce que comprend la première version

| | |
|---|---|
| Taille du kit | Une base et jusqu'à 8 rovers |
| Intervalle de mesure | Toutes les 6 heures |
| Tableau de bord | Déplacement en mm (est, nord, vertical), batterie, signal, nombre de sauts et rovers manquants, avec des alertes par e-mail |
| Données brutes | Observations GNSS brutes sur demande, sous forme de fichiers à télécharger |
| Firmware | [Mis à jour à distance](/fr/dashboard/landslide#mises-à-jour-du-firmware) : la base en LTE, les rovers via la base |

Grillo configure chaque kit avant l'expédition : les appareils sont déjà liés à votre projet et à votre réseau. Vous installez les antennes et la carte SIM, configurez l'APN de la carte SIM et installez les appareils.

Pas encore disponible : ajout d'un rover à un kit déjà en service et configuration complète d'un kit par vous-même.

## Ce dont vous avez besoin

- Votre kit Slide et sa fiche d'installation
- Une antenne GNSS montée sur chaque appareil
- Une carte nano-SIM activée avec un forfait de données, pour la base
- L'APN de votre fournisseur de carte SIM
- Un téléphone Android avec l'application **Grillo Field**. La version iPhone arrive bientôt.
- Votre compte Grillo Cloud, avec le rôle de propriétaire ou d'administrateur du projet

## Étapes de configuration

1. [Installez la carte SIM et configurez l'APN](/fr/hardware/grillo-slide/sim-and-apn) sur la base.
2. [Installez les appareils sur site](/fr/hardware/grillo-slide/installation) et [effectuez le levé de la base](/fr/hardware/grillo-slide/installation#effectuer-le-levé-de-la-base).
3. [Vérifiez les premières mesures](/fr/dashboard/landslide/sensors) dans Grillo Cloud.

En cas de problème, voir [Dépannage](/fr/hardware/grillo-slide/troubleshooting).
