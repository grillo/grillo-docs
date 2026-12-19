---
title: Connecter un Grillo Pulse
sidebar:
  label: Connectivité
---

Chaque Pulse utilise une seule connexion, déterminée par sa version. Consultez votre commande ou l'étiquette du boîtier.

## Pulse Cellular

Pulse Cellular se connecte en LTE. Si votre commande comprend une carte SIM Grillo, Grillo l'installe et la configure : vous n'avez pas à saisir d'APN ni aucun autre paramètre.

1. Vissez l'antenne GNSS (palet) sur la prise SMA marquée `gps`. L'antenne cellulaire est intégrée : il n'y a rien d'autre à monter.
2. Vérifiez qu'il y a une couverture mobile au point d'installation.
3. Branchez le 12 V CC sur le connecteur d'alimentation M12, à l'aide du câble d'alimentation M12 vers CC.

La première connexion peut prendre jusqu'à 5 minutes. Voir [Cellulaire et SIM](/fr/hardware/grillo-pulse/sim-card-setup) pour les détails sur la couverture et la carte SIM.

## Pulse Ethernet

Pulse Ethernet se connecte à un réseau filaire 10/100.

1. Branchez le câble M12 vers Ethernet sur le connecteur Ethernet M12 et serrez-le à fond. Branchez l'autre extrémité sur votre réseau.
2. Pour utiliser la synchronisation GNSS, vissez l'antenne GNSS (palet) sur le connecteur GNSS SMA.
3. Branchez le 12 V CC sur le connecteur d'alimentation M12, à l'aide du câble d'alimentation M12 vers CC. Si votre Pulse Ethernet a l'option PoE, vous pouvez plutôt l'alimenter par son câble réseau, depuis un commutateur ou un injecteur PoE.

Le réseau doit :

- Attribuer automatiquement une adresse au capteur (DHCP)
- Autoriser l'UDP sortant vers les ports 5683 (rapports d'état) et 5684 (données sismiques)
- Autoriser le NTP sortant (port UDP 123), que le capteur peut utiliser pour régler son horloge

Aucun port entrant ni redirection de port n'est nécessaire. Pulse Ethernet est généralement en ligne en moins d'une minute.

## Wi-Fi

Les deux versions disposent d'un matériel Wi-Fi, mais le capteur utilise sa connexion cellulaire ou Ethernet. Le Wi-Fi ne peut pas être configuré par les clients.

## Destination des données

Par défaut, un Pulse envoie ses données sismiques à Grillo. Vous pouvez [les consulter et les télécharger](/fr/dashboard/data/waveforms) dans Grillo Cloud. Pour recevoir plutôt les données sur votre propre serveur, voir [Envoyer les données vers votre propre serveur](/fr/dashboard/data/data-server). Il s'agit d'un paramètre de projet dans Grillo Cloud ; rien ne change sur le capteur.

## Test de réception

La connexion fonctionne lorsque Grillo Cloud affiche le capteur **online**, avec un **Last SOH** récent et le type de connexion attendu.
