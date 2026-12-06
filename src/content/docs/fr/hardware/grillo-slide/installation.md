---
title: Installer Grillo Slide sur site
sidebar:
  label: Installation sur site
---

Installez le kit après avoir [installé la carte SIM et configuré l'APN](/fr/hardware/grillo-slide/sim-and-apn).

## Choisir les emplacements

**Base**

- Sur un sol stable qui ne fait pas partie de la pente surveillée. Le déplacement des rovers est mesuré par rapport à la base : une base qui bouge fausse donc toutes les mesures.
- Avec une couverture mobile pour votre carte SIM.
- Avec une vue dégagée sur le ciel.

**Rovers**

- Aux points que vous voulez surveiller.
- Avec une vue dégagée sur le ciel. Les arbres, les murs et les pentes raides à proximité réduisent la qualité GNSS.
- À portée radio de la base ou d'un autre rover. Les rovers servent de relais les uns pour les autres, jusqu'à quatre sauts de la base.

La portée radio dépend du terrain et n'a pas été caractérisée pour chaque site. Avant de fixer définitivement les supports, vérifiez que chaque rover envoie ses rapports.

## Fixer les appareils

1. Montez une antenne GNSS sur chaque appareil, base et rovers.
2. Fixez chaque appareil et son antenne de façon qu'ils ne puissent ni bouger, ni s'incliner, ni être heurtés. La mesure correspond à la position de l'antenne : une antenne qui bouge sur son support ressemble à un mouvement du sol.
3. Si votre kit comprend des panneaux solaires, placez chacun à l'abri de l'ombre et branchez-le avec le câble fourni.

N'alimentez pas les appareils par USB. Le port USB sert uniquement à la maintenance et n'alimente ni ne recharge l'appareil.

## Mettre sous tension dans l'ordre

Mettez sous tension les **rovers en premier** et la **base en dernier**, le tout en moins de 5 minutes.

À sa mise sous tension, la base effectue un [levé](#effectuer-le-levé-de-la-base) pour déterminer sa propre position, puis lance le premier cycle de mesure avec les rovers.

Si le levé dure trop longtemps, les rovers se remettent en veille et l'ensemble du kit se retrouve au créneau de 6 heures suivant (00:00, 06:00, 12:00 ou 18:00 UTC). Ce n'est pas un problème ; la première mesure arrive simplement plus tard.

## Effectuer le levé de la base

La base est la référence fixe par rapport à laquelle chaque rover est mesuré : elle doit donc connaître sa position exacte. Elle la détermine par un **levé** : elle fait la moyenne de sa position GNSS pendant plusieurs minutes et conserve le résultat comme référence.

La base effectue un levé à chaque démarrage depuis l'état éteint. Pour lancer vous-même un levé, appuyez sur le bouton **RESET** de la base. Faites-le chaque fois que la base a été installée à un nouvel endroit.

La base possède deux petits boutons sur sa carte électronique, juste sous le support de batterie. Vous devez retirer le capot pour y accéder.

| Bouton | Usage |
|---|---|
| **RESET** | Redémarre la base et lance un levé |
| **SETUP** | Active le Bluetooth pour l'application Grillo Field. Voir [Installer la carte SIM et configurer l'APN](/fr/hardware/grillo-slide/sim-and-apn). |

1. Assurez-vous que la base est à son emplacement définitif, que son antenne GNSS est branchée et qu'elle a une vue dégagée sur le ciel.
2. Retirez le capot de la base.
3. Appuyez une fois sur **RESET**. Veillez à ne pas appuyer sur **SETUP** par erreur.
4. Remettez le capot en vérifiant que le joint est bien en place et qu'aucun câble n'est coincé. Ne déplacez ni la base ni son antenne pendant cette opération.
5. Laissez la base immobile et sans intervention pendant le levé. Cela prend généralement environ 5 minutes et peut aller jusqu'à 30.

Une fois le levé terminé, la base effectue un cycle de mesure avec les rovers éveillés, puis suit le calendrier de 6 heures.

Un levé au même endroit ne modifie pas vos mesures. Si la base a été déplacée, sa nouvelle position est utilisée à partir de ce moment ; voir ci-dessous.

Le réveil entre deux cycles ne lance pas de levé. Seuls une mise sous tension ou le bouton **RESET** le font.

## Lire le voyant RTK

Le voyant RTK est le seul voyant visible lorsque le boîtier est fermé.

| Voyant RTK | Signification |
|---|---|
| Clignotant | L'appareil est éveillé mais n'a pas encore de position précise |
| Fixe | L'appareil a une position précise (RTK Fixed) |
| Éteint | L'appareil a terminé sa mesure ou est en veille |

Sur un rover, le voyant doit clignoter, devenir fixe, puis s'éteindre. Un voyant éteint entre deux cycles est normal : les appareils sont en veille la plupart du temps au cours de chaque période de 6 heures.

## Vérifier avant de partir

Ouvrez [cloud.grillo.io](https://cloud.grillo.io) sur votre téléphone et vérifiez la page **Sensors** du réseau :

- La base et chaque rover apparaissent. La base affiche **uploaded** et chaque rover **RTK fixed**.
- Le **Last report** de chaque appareil correspond au cycle qui vient de s'exécuter.
- Les valeurs de batterie et de signal sont présentes.

Voir [Capteurs et pages des appareils](/fr/dashboard/landslide/sensors) pour la signification de chaque valeur.

La première mesure valide de chaque rover devient son zéro. Les déplacements sont mesurés à partir de ce point.

## Si vous déplacez quelque chose plus tard

- **La base ou son antenne bouge :** le déplacement de chaque rover est décalé de la même valeur. [Réinitialisez ensuite la référence](/fr/dashboard/landslide/sensors#réinitialiser-la-référence-dun-rover) de chaque rover.
- **Vous déplacez ou refixez un rover :** réinitialisez la référence de ce rover.
- **Vous coupez puis rétablissez l'alimentation de la base, ou appuyez sur RESET :** elle effectue un nouveau levé. Au même endroit, cela ne modifie pas les mesures.
- **Vous déplacez la base à un nouvel endroit :** appuyez sur **RESET** pour effectuer le levé de la nouvelle position, puis réinitialisez la référence de chaque rover.
