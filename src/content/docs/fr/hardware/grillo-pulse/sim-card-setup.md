---
title: Cellulaire et SIM
---

Cette page concerne uniquement Pulse Cellular.

Pulse Cellular se connecte en LTE Cat-1. Si votre commande comprend une carte SIM Grillo et un forfait de données, Grillo installe et configure la carte SIM avant l'expédition : le capteur se connecte donc dès qu'il est alimenté et couvert par le réseau. Il n'y a ni APN ni autre paramètre mobile à saisir.

Si vous n'utilisez pas de carte SIM Grillo, vous installez votre propre carte SIM avant d'installer le capteur. [Contactez d'abord le support Grillo](/fr/support/contact) : indiquez votre opérateur, et l'APN si votre carte SIM en exige un, afin que le capteur soit configuré en conséquence.

## Installer votre propre carte SIM

C'est la seule raison d'ouvrir un Pulse. Faites-le à l'intérieur, sur un établi propre et sec.

1. Débranchez l'alimentation et tous les câbles.
2. Retournez le capteur. Retirez les six petites vis sous la plaque de base en acier. Ne touchez pas aux quatre grands trous aux extrémités : ils servent à la fixation.
3. Soulevez doucement la plaque de base pour la séparer de la coque. Le géophone est posé sur la plaque de base et reste relié à la carte électronique par son fil ; ne tirez pas dessus.
4. Remplacez la carte SIM dans le support SIM de la carte électronique.
5. Remettez la plaque de base en place, vérifiez qu'aucun fil n'est coincé et que le joint est propre et bien en place, puis serrez les six vis de manière uniforme.

Ouvrir le capteur sans précaution peut laisser entrer l'eau. En cas de doute, demandez conseil au support Grillo avant de commencer.

## Couverture

Pulse Cellular prend en charge le LTE sur la bande 20 (très utilisée au Royaume-Uni et en Europe) et sur les bandes 12 et 13 (utilisées aux États-Unis). Avant de choisir un site :

1. Vérifiez qu'il y a une couverture LTE au point d'installation exact, et pas seulement à proximité.
2. En cas de doute, testez d'abord le capteur à cet endroit.
3. L'antenne cellulaire se trouve à l'intérieur de la coque : éloignez donc le capteur des grandes surfaces métalliques et ne l'installez pas dans un coffret métallique.

Dans Grillo Cloud, la section **Current connection** de la page du capteur affiche son **Link** et son signal, l'**Operator** et l'**ICCID**. Vérifiez le signal à la position d'installation avant de quitter le site.

## Synchronisation

Le capteur règle son horloge à partir du réseau une fois connecté. En cellulaire, la première fois peut prendre jusqu'à 5 minutes ; les données enregistrées avant cela peuvent être mal horodatées.

## S'il ne se connecte pas

- Vérifiez que l'antenne GNSS est vissée sur la prise SMA marquée `gps`, et que le capteur n'est pas dans un coffret ou une armoire métallique.
- Vérifiez la couverture sur le site, ou essayez à un endroit où le signal est plus fort.
- Débranchez l'alimentation 12 V CC, attendez 30 secondes et rebranchez-la.
- Patientez 5 minutes, puis vérifiez Grillo Cloud.
- S'il ne se connecte toujours pas, contactez le support en indiquant l'identifiant de l'appareil (Device ID), l'emplacement du site et l'**ICCID** affiché dans Grillo Cloud, le cas échéant.
