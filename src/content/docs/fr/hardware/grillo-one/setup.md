---
title: Connecter et installer Grillo One
sidebar:
  label: Connexion et installation
---

## Avant de commencer

- [Associez le capteur](/fr/dashboard/sensors/adding-sensor) à Grillo Cloud.
- Un bloc d'alimentation USB-C 5 V et un câble. L'USB-C est le seul moyen d'alimenter Grillo One.
- Pour l'Ethernet : un câble relié à un réseau qui attribue les adresses par DHCP.
- Pour le Wi-Fi : le nom et le mot de passe d'un réseau 2,4 GHz, ainsi qu'un téléphone ou un ordinateur portable.
- Demandez à l'administrateur réseau du site d'autoriser l'UDP sortant sur les ports 5683 et 5684, ainsi que le NTP (port UDP 123).

## Ethernet ou Wi-Fi

Grillo One choisit sa connexion une seule fois, au démarrage :

- Si un câble Ethernet avec une liaison active est branché, il utilise l'Ethernet.
- Sinon, il utilise le Wi-Fi.

Il ne change pas de connexion en cours de fonctionnement. Si vous branchez ou débranchez le câble Ethernet plus tard, redémarrez le capteur en débranchant puis en rebranchant le câble USB-C.

## Connexion en Ethernet

1. Branchez le câble Ethernet sur le capteur.
2. Branchez l'alimentation USB-C.

Le capteur détecte la liaison en 5 secondes environ et obtient une adresse par DHCP. Aucune autre configuration n'est nécessaire.

## Connexion en Wi-Fi

Sans liaison Ethernet ni identifiants Wi-Fi enregistrés, Grillo One lance son propre réseau de configuration.

1. Branchez l'alimentation USB-C, sans câble Ethernet. Le voyant **Network** devient bleu fixe tant que le réseau de configuration est actif.
2. Sur votre téléphone ou ordinateur portable, connectez-vous au réseau Wi-Fi nommé `GrilloOne-XXXX`, où `XXXX` correspond à quatre caractères propres au capteur. Ce réseau n'a pas de mot de passe.
3. Une page de configuration intitulée **Grillo One** s'ouvre. Si ce n'est pas le cas, rendez-vous sur `http://192.168.4.1`.
4. Sous **WiFi Configuration**, choisissez votre réseau dans la liste ou saisissez son nom.
5. Saisissez le mot de passe Wi-Fi et sélectionnez **Connect**.

<div class="docs-screenshot-pair">
  <img src="/img/screenshots/one-wifi-setup.png" alt="La page WiFi Configuration de Grillo One sur un téléphone, avec la liste des réseaux à proximité et des champs pour le nom du réseau et le mot de passe" width="300" />
  <img src="/img/screenshots/one-wifi-configured.png" alt="La page de configuration de Grillo One confirmant que le Wi-Fi est configuré et que l'appareil va redémarrer et se connecter au réseau choisi" width="300" />
</div>

La page confirme **WiFi configured!** Le capteur enregistre les identifiants, redémarre et rejoint votre réseau. Le réseau `GrilloOne-XXXX` disparaît. Par la suite, il se reconnecte automatiquement au même réseau Wi-Fi à chaque démarrage.

Si vous branchez un câble Ethernet pendant que le réseau de configuration est actif, le capteur passe en Ethernet et ignore la configuration Wi-Fi.

## Voyants d'état

Grillo One possède trois voyants de couleur : **Network**, **Sensor** et **Data**.

| Voyant | Couleur | Signification |
|---|---|---|
| Network | Bleu, pulsant | Connexion en cours |
| Network | Bleu, fixe | Le réseau de configuration Wi-Fi est actif ; connectez-vous à `GrilloOne-XXXX` |
| Network | Vert | Connecté |
| Network | Rouge | Échec de la connexion |
| Sensor | Bleu, pulsant | Démarrage |
| Sensor | Vert | Accéléromètre en cours d'enregistrement |
| Sensor | Rouge | L'accéléromètre ne répond pas |
| Data | Clignotement vert | Un paquet de données sismiques a été envoyé |
| Network et Sensor | Violet, clignotant | Mise à jour du firmware en cours. Ne coupez pas l'alimentation. |

Un capteur en bon état affiche Network en vert, Sensor en vert et Data clignotant en vert environ quatre fois par seconde.

Si Network et Sensor sont verts mais que Data ne clignote jamais, le capteur n'est pas encore associé ou n'a pas encore reçu son code de station. Vérifiez qu'il est [associé](/fr/dashboard/sensors/adding-sensor) au bon projet, puis attendez une minute son prochain rapport d'état.

## Fixer le capteur

- Fixez le capteur solidement à la structure ou au sol que vous voulez mesurer. Un capteur mal fixé enregistre ses propres vibrations.
- Installez-le de niveau et notez son orientation pour pouvoir interpréter les canaux nord et est.
- Dans la mesure du possible, tenez-le éloigné des machines, des portes et des zones de passage.
- Utilisez-le en intérieur, ou dans un boîtier adapté à l'emplacement.

Consultez [Emplacement des capteurs](/fr/concepts/sensor-placement) pour choisir un site.

## Vérifier

Dans Grillo Cloud, ouvrez **Sensors** et vérifiez que le capteur est **online** et que son heure **Last SOH** est récente. Grillo One envoie un rapport d'état chaque minute. Voir [Vérifier l'état du capteur](/fr/dashboard/sensors/sensor-status).

## Mises à jour du firmware

Le dernier firmware de Grillo One est la version **1.0.1**.

### Mise à jour à distance

Si le capteur apparaît dans Grillo Cloud avec une version de firmware, le support Grillo peut le mettre à jour à distance. Voir [Mettre à jour le firmware](/fr/dashboard/sensors/firmware-updates). Pendant la mise à jour, les voyants Network et Sensor clignotent en violet ; le capteur redémarre ensuite.

Le nouveau firmware vérifie l'accéléromètre au démarrage. Si cette vérification échoue, le capteur revient de lui-même à la version précédente.

### Capteurs plus anciens

Les anciennes unités Grillo One, y compris les capteurs du projet OpenEEW, peuvent utiliser un firmware plus ancien qui ne peut ni se connecter à Grillo Cloud ni se mettre à jour à distance. Signes révélateurs :

- Le capteur n'apparaît jamais en ligne dans Grillo Cloud, même avec un réseau fonctionnel.
- Il ne crée pas de réseau de configuration `GrilloOne-XXXX`.
- Les voyants ne correspondent pas aux [voyants d'état](#voyants-détat) décrits ci-dessus.

Ces capteurs doivent recevoir le firmware actuel par USB-C depuis un ordinateur. [Contactez le support Grillo](/fr/support/contact) en indiquant l'identifiant de l'appareil : nous vous enverrons l'image complète du firmware et des instructions pas à pas, ou nous mettrons le capteur à jour pour vous.

Le fichier de firmware que Grillo Cloud utilise pour les mises à jour à distance est publié à l'adresse :

```text
https://firmware.cloud.grillo.io/grillo-one/1.0.1/grillo-one-firmware.bin
```

Il s'agit uniquement de l'image applicative. Elle est destinée aux capteurs qui utilisent déjà le firmware Grillo One 1.x ; l'écrire seule sur un capteur plus ancien ne fonctionnera pas.

## Dépannage

| Problème | Que faire |
|---|---|
| Aucun voyant allumé | Vérifiez le câble USB-C et le bloc d'alimentation. Essayez un autre câble et un autre bloc d'alimentation. |
| Le voyant Network reste bleu pulsant | En Ethernet, vérifiez le câble et que le réseau fournit le DHCP. En Wi-Fi, le capteur est peut-être hors de portée. |
| Voyant Network rouge | La connexion a échoué. Vérifiez le câble ou le signal Wi-Fi, puis redémarrez le capteur. |
| Le réseau `GrilloOne-XXXX` n'apparaît pas | Débranchez le câble Ethernet et redémarrez le capteur. Le réseau de configuration ne démarre que s'il n'y a ni liaison Ethernet ni identifiants Wi-Fi enregistrés. |
| Mauvais mot de passe Wi-Fi saisi | Après trois tentatives infructueuses, le capteur oublie les identifiants enregistrés, redémarre et rouvre le réseau de configuration. Connectez-vous-y et saisissez à nouveau les identifiants. |
| Passage du Wi-Fi à l'Ethernet, ou inversement, sans effet | La connexion est choisie au démarrage. Redémarrez le capteur. |
| Network vert mais capteur hors ligne dans Grillo Cloud | L'UDP sortant sur les ports 5683 et 5684 est probablement bloqué. Adressez-vous à l'administrateur réseau. Vérifiez aussi que le capteur est associé au bon projet. |
| En ligne dans Grillo Cloud mais Data ne clignote jamais | Le capteur n'a pas encore reçu son code de station. Vérifiez qu'il est associé, puis attendez une minute. |
| Voyant Sensor rouge | L'accéléromètre n'a pas répondu. Redémarrez le capteur ; s'il reste rouge, contactez le support. |
| Jamais en ligne, pas de réseau de configuration ou voyants inhabituels | Il s'agit peut-être d'un capteur plus ancien. Voir [Capteurs plus anciens](#capteurs-plus-anciens). |

[Contactez le support Grillo](/fr/support/contact) en indiquant l'identifiant de l'appareil et la couleur des trois voyants.
