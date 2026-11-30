---
title: Envoyer les données vers votre propre serveur
---

Avec le [forfait](/fr/dashboard/plans) Network, vos capteurs envoient leurs données sismiques vers votre propre serveur, par exemple pour alimenter Earthworm ou SeisComP sur votre réseau. Vous choisissez l'adresse dans Grillo Cloud.

Les capteurs continuent dans tous les cas d'envoyer leurs rapports d'état à Grillo ; vous les gérez et les surveillez donc toujours dans Grillo Cloud.

## Ce qui change

| | Envoi vers Grillo (autres forfaits) | Envoi vers votre serveur (Network) |
|---|---|---|
| État, statut et historique de connexion des capteurs | Dans Grillo Cloud | Dans Grillo Cloud |
| Informations et réglages des stations | Dans Grillo Cloud | Dans Grillo Cloud |
| Formes d'onde sismiques | Stockées par Grillo | Livrées uniquement à votre serveur |
| Traces en direct et **Waveforms** dans Grillo Cloud | Disponibles | Non disponibles |
| Déclenchements et alertes de déclenchement (Structural) | Disponibles | Non disponibles |
| Détection des séismes et alertes (Seismic et Enterprise) | Disponibles | Non disponibles |

L'adresse s'applique à tous les capteurs du projet. Elle ne peut pas être définie pour un seul capteur.

## Ce dont votre serveur a besoin

Les capteurs envoient des paquets de formes d'onde via CoAP sur UDP, en IPv4. Votre serveur doit :

- Être joignable depuis chaque capteur à un nom d'hôte ou une adresse IPv4 fixe
- Accepter l'UDP entrant sur le port de votre choix
- Exécuter un logiciel qui reçoit les paquets de formes d'onde de Grillo et les transmet à votre système sismique

## Recevoir les données avec coap2seis

[coap2seis](https://github.com/grillo/coap2seis) est le récepteur open source de Grillo. Il s'exécute sur votre serveur, écoute les paquets des capteurs sur le port UDP 5684 et écrit les données vers :

| Sortie | Utilisez-la pour |
|---|---|
| Un ring **Earthworm**, via PyEW | Alimenter un système Earthworm en temps réel |
| Des fichiers **miniSEED**, un par station, canal et jour | ObsPy, SeisComP, l'archivage et le post-traitement |

Les codes de station, de canal et de réseau proviennent des capteurs ; les données arrivent donc nommées comme dans Grillo Cloud. Vous pouvez définir un code de réseau fixe et le code de localisation (`00` par défaut).

Pour l'installer :

```bash
git clone https://github.com/grillo/coap2seis.git
cd coap2seis
pip install -e .
pip install obspy          # for miniSEED output
python -m coap2seis
```

Il demande la sortie, le port et les codes, avec des valeurs par défaut raisonnables. Le dépôt inclut aussi un service systemd pour le faire tourner en permanence. Voir son [README](https://github.com/grillo/coap2seis#readme) pour toutes les options.

coap2seis lit le format de données JSON des capteurs. Avant de basculer, demandez au support Grillo de confirmer que vos capteurs envoient ce format.

Installez et testez le récepteur avant de basculer les capteurs vers lui. [Contactez le support Grillo](/fr/support/contact) si vous avez besoin d'aide pour le connecter à votre système.

## Définir la destination des données

Ouvrez **Project settings → Data destination**. La page affiche :

- **Address** : l'endroit où les capteurs envoient actuellement leurs données
- **Sensors** : combien de capteurs du projet ont basculé vers elle
- **Changed** : qui l'a modifiée, et quand
- **Previous** : l'adresse précédente, avec **Use previous** pour y revenir

Les propriétaires et les administrateurs peuvent la modifier. Les membres peuvent la voir ; les lecteurs ne la voient pas.

1. Saisissez la **New address** sous la forme `coap://` suivi d'un nom d'hôte ou d'une adresse IPv4 et, éventuellement, d'un port, par exemple `coap://seismic.example.org:5684`. Pas de chemin, pas d'adresse IPv6, et 127 caractères au maximum. Grillo Cloud la vérifie pendant la saisie.
2. Confirmez la modification. La boîte de dialogue affiche l'ancienne et la nouvelle adresse.

Chaque capteur bascule à son prochain rapport d'état, dans une minute environ, et y envoie dès lors ses données sismiques.

:::note[Après le redémarrage d'un capteur]
Avec le micrologiciel actuel de Grillo Pulse, un capteur revient à l'adresse par défaut de Grillo à chaque redémarrage, jusqu'à ce que son prochain rapport d'état, environ une minute plus tard, lui redonne votre adresse. Attendez-vous à perdre jusqu'à une minute de données sur votre serveur après chaque redémarrage.
:::

Pour supprimer l'adresse, effacez-la et confirmez. Les capteurs conservent l'adresse qu'ils ont.

## Vérifier que cela a fonctionné

- Sur votre serveur, vérifiez que des paquets arrivent de chaque capteur.
- Dans **Project settings → Data destination**, **Sensors** doit compter tous les capteurs comme basculés.
- Dans Grillo Cloud, les capteurs doivent rester **online**. Les rapports d'état ne sont pas affectés par ce réglage.

Si les paquets n'arrivent pas, vérifiez que le nom d'hôte se résout depuis le réseau des capteurs et que le port UDP est ouvert dans votre pare-feu.
