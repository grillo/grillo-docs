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
- Adapté aux antennes cellulaire, Ethernet et de positionnement nécessaires

Notez les sources de bruit ambiant inévitables.

## Préparer avant la fixation

1. Effectuez le [démarrage rapide Pulse](/fr/hardware/grillo-pulse/quick-start).
2. Vérifiez que le capteur est associé au bon projet.
3. Notez et photographiez les étiquettes extérieures.
4. Vérifiez que la visserie de fixation est adaptée à la surface.
5. Relisez les instructions fournies pour le boîtier, les câbles et l'étanchéité.
6. Coupez l'alimentation avant toute intervention d'installation.

## Fixer et orienter

Le géophone mesure le mouvement vertical : le boîtier doit donc être installé dans l'orientation verticale indiquée et mis de niveau à l'aide des repères fournis.

- Débarrassez la surface de fixation des matériaux non adhérents.
- Fixez le support de façon qu'il ne puisse ni basculer, ni glisser, ni pivoter.
- Utilisez un niveau sur la surface de référence indiquée sur le schéma d'installation.
- Ne déduisez pas l'orientation d'un connecteur ou d'une entrée de câble.
- Faites passer les câbles avec un serre-câble anti-traction et une boucle d'égouttement si nécessaire.
- Respectez les limites de courbure et d'étanchéité des câbles d'antenne.

## Alimentation et étanchéité

- Vérifiez que le géophone est branché (voir [Démarrage rapide Pulse](/fr/hardware/grillo-pulse/quick-start#3-brancher-le-géophone)) avant de refermer le boîtier pour la dernière fois.
- Alimentez le capteur en 9–16 V CC (12 V nominal) via son connecteur d'alimentation M12.
- Ne branchez rien sur les ports USB. Ils ne transportent que des données, pour la maintenance, et ne peuvent pas alimenter le capteur.
- N'ouvrez pas et ne modifiez pas le boîtier, sauf pour brancher le géophone ou à la demande du support Grillo.
- Assurez-vous que chaque connecteur M12 et SMA est serré à fond.
- Inspectez les joints, les entrées de câbles et les serre-câbles avant de mettre sous tension.
- Veillez à ce que les câbles ne puissent pas recueillir d'eau ni la diriger vers le boîtier.

## Réception finale

Avant de quitter le site :

1. Vérifiez que le capteur est bien fixé, vertical et de niveau.
2. Notez les coordonnées, l'altitude, l'orientation, le mode de fixation, l'emplacement des antennes, et prenez des photos.
3. Mettez à jour la position de la station dans Grillo Cloud. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor).
4. Vérifiez que le capteur est **online** dans Grillo Cloud, avec un **Last SOH** récent et le type de connexion attendu.
5. Pour Pulse Cellular, vérifiez la force du signal à la position d'installation.

Si ces vérifications ne peuvent pas être effectuées, considérez l'installation comme incomplète.
