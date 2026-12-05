---
title: Questions fréquentes
---

## Comptes et accès

### Où me connecter ?

- Grillo Pulse et Grillo One : [cloud.grillo.io](https://cloud.grillo.io)
- Grillo Slide : [slide.grillo.io](https://slide.grillo.io)

Les deux utilisent des comptes distincts.

### Comment obtenir un compte ?

Sur invitation. Grillo crée votre projet et vous invite par e-mail ; inscrivez-vous avec l'adresse à laquelle l'invitation a été envoyée. Voir [Créer un compte](/fr/dashboard/account/creating-account). Pour Slide, Grillo crée votre identifiant de connexion.

### Comment ajouter un collègue ou changer le rôle de quelqu'un ?

Demandez-le au support Grillo. Les projets, les personnes et les rôles sont gérés par Grillo, pas dans le tableau de bord. Voir [Ajouter des collègues](/fr/dashboard/organizations/managing-members).

### De quel forfait ai-je besoin ?

**Structural** pour les bâtiments et les infrastructures : les capteurs enregistrent lorsque les secousses franchissent un seuil, et Grillo vous envoie un e-mail lorsqu'elles atteignent un niveau d'alerte. **Network** pour les réseaux sismiques qui effectuent leur propre traitement : données continues, téléchargement des formes d'onde et flux en temps réel. **Seismic** ajoute la détection automatique des séismes et un catalogue d'événements. **Enterprise** est conçu pour les systèmes nationaux et l'alerte précoce. Voir [Forfaits](/fr/dashboard/plans).

## Installer les capteurs

### Qu'est-ce qu'un Device ID ?

Pour Pulse et One, l'identifiant hexadécimal de 12 caractères en majuscules inscrit sur l'étiquette du capteur, par exemple `A0B1C2D3E4F5`. Le QR code de l'étiquette contient le même identifiant. Les appareils Slide portent un identifiant qui commence par `slide-`.

### Quelle est la différence entre associer et connecter ?

**Associer** ajoute un capteur à votre projet dans Grillo Cloud, à l'aide de son Device ID ou de son QR code. **Connecter** donne au capteur sa liaison Ethernet, Wi-Fi ou cellulaire. Un capteur associé apparaît hors ligne tant qu'il n'est pas alimenté et connecté.

### Dois-je définir un APN ?

- **Grillo Pulse Cellular :** non si votre commande inclut une carte SIM Grillo ; Grillo l'installe et la configure. Sinon, contactez le support Grillo avant d'installer la vôtre.
- **Grillo Slide :** oui, sur la base, avec l'application Grillo Field. Voir [Installer la carte SIM et définir l'APN](/fr/hardware/grillo-slide/sim-and-apn).

### Comment alimenter chaque capteur ?

- **Grillo Pulse :** 12 V CC par son connecteur d'alimentation M12. Il n'a ni panneau solaire ni batterie intégrés ; sur un site hors réseau, alimentez-le avec un kit solaire Grillo, ou avec votre propre régulateur de charge solaire et une batterie fournissant 12 V CC. Ses ports USB ne transportent que des données et ne peuvent pas alimenter le capteur.
- **Grillo One :** USB-C, 5 V. C'est sa seule entrée d'alimentation.
- **Grillo Slide :** batterie interne avec une entrée solaire.

### L'application Grillo Field existe-t-elle sur iPhone ?

Pas encore. Grillo Field est disponible sur Android, et la version iPhone arrive bientôt.

## Dépannage

### Pourquoi mon capteur est-il hors ligne ?

Un capteur est en ligne lorsque Grillo Cloud a reçu de lui un rapport d'état au cours des 2,5 dernières minutes. Vérifiez que vous êtes dans le bon projet, puis vérifiez l'alimentation et la connexion. Suivez [Vérifier l'état d'un capteur](/fr/dashboard/sensors/sensor-status).

### Mon Grillo One est en ligne mais n'envoie aucune donnée

Un Grillo One n'envoie de données sismiques qu'une fois associé et après avoir reçu son code de station. Vérifiez qu'il est [associé](/fr/dashboard/sensors/adding-sensor) dans le bon projet, puis patientez une minute.

### Où se trouve le voyant d'état du Pulse ?

Côté connecteurs, à côté de la prise GPS. Voir [Voyant d'état](/fr/hardware/grillo-pulse/troubleshooting#voyant-détat) pour la signification de ses couleurs, et utilisez Grillo Cloud pour les détails.

### J'ai un ancien Grillo One qui ne se connecte pas

Il utilise peut-être un ancien firmware. Voir [Anciens capteurs](/fr/hardware/grillo-one/setup#capteurs-plus-anciens).

### Comment relever à nouveau la position d'une base Slide ?

Retirez le couvercle de la base et appuyez sur **RESET**. La base relève aussi sa position à chaque mise sous tension. Voir [Relever la position de la base](/fr/hardware/grillo-slide/installation#effectuer-le-levé-de-la-base).

## Données et firmware

### Puis-je télécharger mes données sismiques ?

Avec les forfaits Structural, Seismic et Enterprise, oui : ouvrez **Waveforms**, choisissez la station, les canaux et la fenêtre, puis sélectionnez **Download** pour obtenir du miniSEED ou du CSV. Voir [Afficher et télécharger les formes d'onde](/fr/dashboard/data/waveforms). Avec le forfait Network, vos capteurs [envoient leurs données à votre propre serveur](/fr/dashboard/data/data-server), où l'outil open source [coap2seis](https://github.com/grillo/coap2seis) de Grillo peut les transmettre à Earthworm ou les écrire en miniSEED.

Pour Slide, utilisez [Exports](/fr/slide-cloud/exports).

### Puis-je mettre à jour le firmware à distance ?

- **Grillo One** et les anciens **Pulse** en firmware 1.x : oui, depuis [Grillo Cloud](/fr/dashboard/sensors/firmware-updates).
- **Grillo Pulse actuel :** pas encore ; Grillo le met à jour pour vous.
- **Grillo Slide :** oui, à distance : la base par LTE et les rovers par l'intermédiaire de la base. Voir [Mises à jour du firmware](/fr/slide-cloud/firmware-and-api#mises-à-jour-du-firmware).

### Existe-t-il une API publique ?

Avec le forfait Enterprise, oui. Grillo Cloud propose une [Data API](/fr/dashboard/data/api) en lecture seule pour les capteurs, les rapports d'état, les événements et les déclenchements, avec des clés émises par le support Grillo. Grillo Cloud for Slide a ses propres [jetons d'API](/fr/slide-cloud/firmware-and-api#jetons-dapi) en lecture seule.

### La carte en direct est-elle une alerte sismique officielle ?

Non. En mode Live, elle montre les détections réelles de votre projet, et en mode Simulation un séisme fictif. Aucun des deux n'est un service d'alerte public. Voir [Carte en direct](/fr/events/live-map).

### Grillo Slide envoie-t-il des alertes de glissement de terrain ?

Pas encore. Consultez le mouvement sur le tableau de bord et interprétez-le avec un spécialiste en géotechnique. Voir [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring).

## Obtenir de l'aide

Utilisez la messagerie instantanée de ce site, ou consultez [Contacter le support](/fr/support/contact).
