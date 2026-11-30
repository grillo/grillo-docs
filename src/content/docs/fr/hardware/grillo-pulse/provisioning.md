---
title: Associer un Grillo Pulse
sidebar:
  label: Association dans Grillo Cloud
---

**Associer** (claim) un capteur l'ajoute à votre projet dans Grillo Cloud. Le connecter au réseau cellulaire ou Ethernet est une étape de configuration distincte.

## Prérequis

- Un [compte Grillo Cloud](/fr/dashboard/account/creating-account) avec le rôle **Owner** ou **Admin** dans le projet auquel appartiendra le capteur
- L'identifiant de l'appareil (Device ID) à 12 caractères du capteur

## Associer le capteur

1. Connectez-vous sur [cloud.grillo.io](https://cloud.grillo.io).
2. Sélectionnez le projet voulu dans le sélecteur de projet.
3. Ouvrez **Sensors** et sélectionnez **Add sensor**.
4. Saisissez l'identifiant complet de l'appareil et sélectionnez **Claim**.

Grillo Cloud crée la station du capteur, nommée d'après le code réseau du projet et les quatre derniers caractères de l'identifiant de l'appareil. Voir [Associer un capteur](/fr/dashboard/sensors/adding-sensor) pour les messages d'erreur et la dissociation.

## Ajouter les métadonnées d'installation

La boîte de dialogue vous demande ensuite de le placer (**Place it**) : nom de la station, site, latitude, longitude et altitude. À la position d'installation, **Use my location** renseigne la position depuis votre téléphone. Si vous effectuez l'association sur l'établi, sélectionnez **Place later**, puis, sur le site, ouvrez la page du capteur et sélectionnez **Edit**.

Relevez les coordonnées définitives à la position d'installation, et non à un emplacement provisoire sur l'établi. Tant que la station n'a pas de position, la détection des séismes l'ignore.

## Vérifier après la connexion

Une association réussie ne prouve pas que les données arrivent. Une fois la connectivité et l'alimentation configurées, vérifiez :

- L'identifiant de l'appareil et le code de station corrects
- L'état **online**, et **Data** affichant **receiving**
- Une heure **Last SOH** récente
- Le type de connexion attendu
- Un signal cellulaire plausible, le cas échéant
- Les coordonnées et l'emplacement corrects

Certains champs d'état varient selon la configuration du capteur et peuvent être indisponibles.

Voir [Vérifier l'état du capteur](/fr/dashboard/sensors/sensor-status).
