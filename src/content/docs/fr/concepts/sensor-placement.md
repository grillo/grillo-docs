---
title: Emplacement des capteurs
---

Cette page porte sur les stations sismiques. Pour Grillo Slide, voir [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring).

Une station sismique doit mesurer le mouvement du sol ou de la structure étudiée tout en limitant les vibrations sans rapport. Le bon site dépend de l'instrument et de l'objectif de surveillance.

## Choisir un site stable

Privilégiez un emplacement offrant :

- Un couplage rigide à une dalle de béton, une fondation, le substratum rocheux ou un pilier construit à cet effet
- Peu de vibrations dues aux machines, à la circulation, aux portes et aux pas
- Une température stable et une protection adaptée au boîtier
- Une alimentation et des communications fiables
- Un accès sûr pour l'inspection et la maintenance
- Un faible risque d'inondation, de malveillance, de dommages aux câbles ou d'obstruction de l'antenne

Les installations au rez-de-chaussée ou au sous-sol sont normalement plus représentatives du mouvement du sol que celles des étages supérieurs. Un capteur à un étage supérieur peut être utile pour la réponse de la structure, mais sa forme d'onde inclut le mouvement du bâtiment et doit être documentée en conséquence.

## Étudier le bruit plutôt qu'appliquer des distances fixes

Les sources de vibration varient trop pour qu'une distance de séparation universelle convienne. Une petite pompe solidaire de la même dalle peut compter davantage qu'une machine plus grande située plus loin, et le bruit routier ou ferroviaire dépend de la nature du sol et du trafic.

Étudiez le site envisagé pendant que les sources de bruit probables sont actives. Tenez compte :

- Des équipements de climatisation et de ventilation, des pompes, des groupes électrogènes, des compresseurs et des ascenseurs
- Des véhicules, des voies ferrées, des chantiers et de la circulation piétonne
- Du vent agissant sur un boîtier, un poteau, une antenne ou un câble mal fixé
- De l'écoulement de l'eau, de l'impact de la pluie et de la végétation
- Des équipements électriques et des alimentations de mauvaise qualité

Si possible, comparez les sites candidats à l'aide de mesures de formes d'onde ou de spectres de bruit avant l'installation définitive.

## Fixer rigidement

- Débarrassez la surface de fixation des matériaux non adhérents.
- Utilisez une visserie adaptée au support.
- Empêchez le basculement, le glissement et la rotation.
- Évitez que la tension et le mouvement des câbles ne transmettent des efforts au capteur.
- Évitez la moquette, la mousse, les dalles de plancher technique et les poteaux souples, sauf si l'objectif de surveillance l'exige expressément.
- Revérifiez les fixations et la mise à niveau après l'installation.

Pour les équipements extérieurs, utilisez un socle ou un pilier stable et une installation de boîtier approuvée pour les conditions locales de météo, de drainage et de sécurité.

## Orienter et mettre à niveau l'instrument

Suivez la surface de référence et les repères d'axes propres au capteur et au boîtier utilisés.

- Un géophone vertical doit rester droit et de niveau, dans la tolérance spécifiée.
- Les axes horizontaux de l'accéléromètre doivent avoir une orientation consignée.
- Si les axes ne sont pas alignés sur le nord et l'est géographiques, consignez l'azimut réel pour que les données puissent être interprétées ou tournées correctement.
- Ne déduisez pas l'orientation d'un connecteur, car la disposition de la carte et du boîtier peut changer.

## Consigner les métadonnées de la station

À l'installation, consignez :

- Le Device ID et le code de station
- Les coordonnées et l'altitude
- La révision du capteur et du boîtier
- La surface et la méthode de fixation
- L'orientation des axes et la mise à niveau
- L'étage ou l'emplacement dans la structure
- Le mode d'alimentation et de communication
- Les sources de bruit à proximité
- La date d'installation et des photos

Mettez à jour ce relevé chaque fois que l'équipement ou les conditions du site changent.

## Vérifier après l'installation

Une station n'est pas validée du seul fait qu'elle apparaît en ligne. Vérifiez que :

1. La télémétrie actuelle parvient au système prévu.
2. L'horodatage et les métadonnées de la station sont corrects.
3. Les formes d'onde sont continues et plausibles. Vérifiez-les dans la [vue en direct](/fr/dashboard/data/waveforms) de Grillo Cloud ou dans votre propre système.
4. Le bruit de fond convient à l'objectif de surveillance.
5. L'activité locale connue est reconnaissable et ne sature pas le canal.
6. Le boîtier, les câbles, les antennes et la fixation sont bien assurés.

## Guides associés

- [Installation physique de Pulse](/fr/hardware/grillo-pulse/physical-installation)
- [Installation de Grillo One](/fr/hardware/grillo-one/setup#fixer-le-capteur)
- [Installation de Grillo Slide](/fr/hardware/grillo-slide/installation)
- [Qualité des données](/fr/concepts/data-quality)
- [Dépannage de Pulse](/fr/hardware/grillo-pulse/troubleshooting)
