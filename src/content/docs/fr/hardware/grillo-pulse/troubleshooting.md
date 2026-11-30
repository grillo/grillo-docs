---
title: Dépannage de Grillo Pulse
sidebar:
  label: Dépannage
---

Commencez par Grillo Cloud : c'est le seul moyen de vérifier un Pulse depuis l'extérieur, car les voyants d'état se trouvent à l'intérieur du boîtier. N'ouvrez pas, ne réinitialisez pas et ne recâblez pas le capteur, sauf à la demande du support Grillo.

## Voyants d'état

Grillo Pulse possède trois voyants d'état sur sa carte électronique. Ils ne sont pas visibles lorsque le boîtier est fermé ; ils ne sont donc utiles que si le support Grillo vous demande de l'ouvrir.

| Voyant | Signification |
|---|---|
| **Vert** allumé | La connexion cellulaire ou Ethernet est établie |
| **Rouge** allumé | La connexion a échoué. Le capteur continue de réessayer. |
| Vert et rouge éteints | Le capteur démarre ou est encore en cours de connexion |
| **Blanc** clignotant | Des données sont en cours d'envoi. Chaque clignotement correspond à un paquet. |

Un capteur en bon état affiche le vert allumé et le blanc clignotant régulièrement.

## Rassembler les informations

Avant de contacter le support, notez :

- L'identifiant de l'appareil (Device ID), et s'il s'agit d'un Pulse Cellular ou d'un Pulse Ethernet
- La version de firmware affichée dans Grillo Cloud
- Le projet et le code de station
- L'état et le **Last SOH** dans Grillo Cloud
- Le type de connexion et la force du signal, s'ils sont affichés
- Les changements récents sur le site : réseau, alimentation ou déplacement du capteur
- Des photos de l'installation et de l'étiquette

## Le capteur n'apparaît pas dans Grillo Cloud

1. Sélectionnez le bon projet dans le sélecteur de projet.
2. Filtrez par identifiant d'appareil et par code de station.
3. Vérifiez que le capteur a bien été [associé](/fr/hardware/grillo-pulse/provisioning).
4. Si Grillo Cloud indique, lors de l'association, que l'identifiant ne figure pas dans l'inventaire de Grillo, vérifiez les 12 caractères de l'étiquette. S'il reste introuvable, contactez le support.

## Le capteur est hors ligne

1. Consultez **Last SOH** et l'[historique de connectivité](/fr/dashboard/sensors/sensor-details#connectivité) du capteur pour voir quand il a cessé d'envoyer des rapports et s'il subit des coupures.
2. Vérifiez que le câble d'alimentation M12 est branché et serré, et que l'alimentation 12 V CC ou le kit solaire fournit du courant.
3. Vérifiez la connexion :
   - Pulse Cellular : vérifiez que l'antenne cellulaire est sur le connecteur cellulaire SMA, ainsi que la couverture mobile sur le site.
   - Pulse Ethernet : vérifiez que le câble est bien enfoncé à travers l'entrée étanche, que le port est actif et que le réseau attribue les adresses par DHCP.
4. Pulse Ethernet sur un réseau administré : vérifiez que l'UDP sortant sur les ports 5683 et 5684 est autorisé. Adressez-vous à l'administrateur réseau.
5. Redémarrez le capteur : débranchez le câble d'alimentation M12, attendez 30 secondes et rebranchez-le.
6. Patientez jusqu'à 5 minutes (cellulaire) ou 1 minute (Ethernet), puis actualisez Grillo Cloud.
7. Contactez le support s'il reste hors ligne.

## L'emplacement ou la station est incorrect

Ouvrez le capteur dans Grillo Cloud, sélectionnez **Edit**, corrigez le nom, le site ou la position, puis enregistrez. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor). Pour changer le code de station, contactez le support. L'orientation physique doit être corrigée sur l'installation elle-même.

## Données bruitées ou invraisemblables

- Si le canal du géophone (`EHZ`) est plat ou absent alors que les canaux de l'accéléromètre semblent normaux, vérifiez que le géophone est branché sur son connecteur de la carte électronique. Voir [Démarrage rapide Pulse](/fr/hardware/grillo-pulse/quick-start#3-brancher-le-géophone).

- Vérifiez que le boîtier est fixé rigidement, vertical et de niveau.
- Recherchez des fixations desserrées, ou des câbles qui touchent ou tirent le boîtier.
- Notez les machines, la circulation, le vent et les personnes à proximité.
- Vérifiez l'extérieur du boîtier à la recherche de dommages ou de signes d'infiltration d'eau.
- Contactez le support en joignant des photos de l'installation et les heures auxquelles vous avez constaté le problème.

## Mises à jour du firmware et réinitialisation

Le Grillo Pulse actuel ne peut pas encore être mis à jour depuis Grillo Cloud ; Grillo le met à jour pour vous. Voir [Mettre à jour le firmware](/fr/dashboard/sensors/firmware-updates).

N'ouvrez pas le boîtier, ne branchez pas d'USB et ne tentez pas de réinitialisation d'usine, sauf à la demande du support Grillo.

[Contacter le support →](/fr/support/contact)
