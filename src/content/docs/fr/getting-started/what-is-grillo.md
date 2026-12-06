---
title: Qu’est-ce que Grillo ?
---

Grillo conçoit des capteurs connectés et des logiciels cloud pour surveiller les séismes et les glissements de terrain.

## Capteurs

- **[Grillo Pulse](/fr/hardware/grillo-pulse)** combine un géophone vertical et un accéléromètre MEMS à trois axes. Il existe en version mobile ou Ethernet.
- **[Grillo One](/fr/hardware/grillo-one)** est un capteur open source pour les fortes secousses, doté d’un accéléromètre MEMS à trois axes et d’une connexion Ethernet ou Wi-Fi.
- **[Grillo Slide](/fr/hardware/grillo-slide)** est un kit qui comprend une base GNSS et jusqu’à huit mobiles. Il mesure au millimètre les déplacements du terrain sur les pentes.

## Grillo Cloud

[Grillo Cloud](/fr/dashboard), accessible sur [cloud.grillo.io](https://cloud.grillo.io), est l’application web de tous les capteurs Grillo. Pour Pulse et One, elle vous permet de :

- Associer les capteurs à l’aide de leur identifiant (Device ID) et les placer sur la carte
- Consulter l’état, la connectivité, le signal et le micrologiciel de chaque capteur dans un même tableau
- Suivre les stations et les détections sur la carte en direct
- Inviter des collègues et configurer des alertes par e-mail, webhook ou SMS

### Forfaits

Les autres fonctions de Grillo Cloud dépendent du [forfait](/fr/dashboard/plans) du projet :

- **Structural** : Grillo Cloud enregistre des [déclenchements](/fr/dashboard/triggers) lorsque les secousses dans un bâtiment ou une infrastructure dépassent un seuil. Il vous avertit lorsqu’elles atteignent un [niveau d’alerte](/fr/dashboard/alerts).
- **Network** : les capteurs envoient leurs données sismiques vers [votre propre serveur](/fr/dashboard/data/data-server). Grillo Cloud continue de surveiller leur état.
- **Seismic** et **Enterprise** : [détection automatique des séismes](/fr/events), catalogue d’événements, carte en direct, [alertes de séisme](/fr/events/earthquake-alerts) et formes d’onde à consulter et à télécharger.

Le forfait Enterprise ajoute une [API de données](/fr/dashboard/data/api) en lecture seule.

### Forfait Landslide

Les kits Grillo Slide relèvent du [forfait Landslide](/fr/dashboard/landslide), dans le même Grillo Cloud. Il affiche le déplacement, l’état et le niveau de batterie de chaque rover, envoie par e-mail des alertes de mouvement et d’appareil, et enregistre sur demande des fichiers GNSS bruts. Le micrologiciel de Slide se met à jour à distance.

## Application Grillo Field

**Grillo Field** est l’application mobile qui permet de configurer Grillo Slide par Bluetooth, notamment l’APN de la base. Vous vous y connectez avec votre compte Grillo Cloud. Elle est disponible sur Android. La version pour iPhone est à venir.

## Votre propre système sismique

Pulse et One peuvent envoyer leurs données sismiques vers un serveur que vous gérez. [coap2seis](https://github.com/grillo/coap2seis), l’outil open source de Grillo, reçoit ces données et les transmet à Earthworm ou écrit des fichiers miniSEED pour SeisComP et ObsPy. Avec l’offre Network, vous configurez vous-même l’adresse dans Grillo Cloud, où vous continuez à gérer les capteurs. Consultez [Envoyer les données vers votre propre serveur](/fr/dashboard/data/data-server).

## Obtenir de l’aide

Utilisez le chat de ce site ou consultez la page [Contacter l’assistance](/fr/support/contact).
