---
title: Installer un Grillo Pulse
sidebar:
  label: Installation physique
---

Un capteur sismique doit être couplé rigidement à une partie stable du sol ou de la structure. La qualité du site compte souvent davantage que de petites différences de caractéristiques entre capteurs.

## Choisir le site

Privilégiez un emplacement :

- Sur une dalle de béton, sur le substratum rocheux ou sur un autre élément structurel rigide
- Au niveau du sol ou à proximité
- À l'écart des machines, pompes, équipements CVC, portes, routes et zones de passage
- Protégé des inondations, de l'eau stagnante, des chocs, des manipulations malveillantes et des tensions sur les câbles
- Accessible pour la maintenance
- Adapté à la connexion : une couverture mobile pour Pulse Cellular (son antenne est à l'intérieur de la coque, donc pas dans un coffret métallique), ou un câble réseau pour Pulse Ethernet, et une vue dégagée sur le ciel pour l'antenne GNSS

Notez les sources de bruit ambiant inévitables.

## Préparer avant la fixation

1. Effectuez le [démarrage rapide Pulse](/fr/hardware/grillo-pulse/quick-start).
2. Vérifiez que le capteur est associé au bon projet.
3. Notez et photographiez les étiquettes extérieures.
4. Vérifiez que la visserie de fixation est adaptée à la surface.
5. Prévoyez quatre boulons ou chevilles M5 adaptés à la surface.
6. Coupez l'alimentation avant toute intervention d'installation.

## Fixer et orienter

Boulonnez la plaque de base en acier à plat sur une surface horizontale, coque vers le haut. Elle comporte deux trous de 5,5 mm à chaque extrémité, pour des boulons ou chevilles M5.

![Grillo Pulse vu de dessus : la coque mesure 164 mm de long, la plaque de base en acier 194 × 97 mm, avec deux trous de fixation à chaque extrémité. Le repère nord, un triangle et la lettre n, se trouve sur le dessus, dans le coin à l'extrémité opposée aux connecteurs.](/img/products/grillo-pulse-top.webp)

- Débarrassez la surface de fixation des matériaux non adhérents.
- Orientez vers le nord le repère nord situé sur le dessus de la coque (un triangle et la lettre `n`, dans le coin opposé aux connecteurs). Le capteur rapporte ses canaux horizontaux par rapport à ce repère.
- Vérifiez avec un niveau posé sur le dessus de la plaque de base que le capteur est de niveau.
- Serrez les quatre boulons de façon que la plaque ne puisse ni basculer, ni glisser, ni pivoter.
- Faites passer les câbles avec un serre-câble anti-traction et une boucle d'égouttement si nécessaire.
- Respectez les limites de courbure et d'étanchéité des câbles d'antenne.

## Alimentation et étanchéité

- Alimentez le capteur en 9–16 V CC (12 V nominal) via son connecteur d'alimentation M12 ou, sur Pulse Ethernet avec l'option PoE, par son câble Ethernet.
- N'ouvrez pas et ne modifiez pas le capteur, sauf à la demande du support Grillo.
- Assurez-vous que chaque connecteur M12 et SMA est serré à fond.
- Posez un capuchon sur chaque prise inutilisée et vérifiez les serre-câbles avant de mettre sous tension.
- Faites passer les câbles de façon que l'eau s'en écoule, et non qu'elle les suive jusqu'aux connecteurs.

## Réception finale

Avant de quitter le site :

1. Vérifiez que le capteur est bien fixé, vertical et de niveau.
2. Notez les coordonnées, l'altitude, l'orientation, le mode de fixation, l'emplacement des antennes, et prenez des photos.
3. Mettez à jour la position de la station dans Grillo Cloud. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor).
4. Vérifiez que le capteur est **online** dans Grillo Cloud, avec un **Last SOH** récent et le type de connexion attendu.
5. Pour Pulse Cellular, vérifiez la force du signal à la position d'installation.

Si ces vérifications ne peuvent pas être effectuées, considérez l'installation comme incomplète.
