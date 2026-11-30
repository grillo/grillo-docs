---
title: Sites et appareils
---

## Ouvrir un site

Sélectionnez **Sites**, puis **Open site**. La page du site affiche :

- Le nombre d'appareils à l'état **Reporting**, **Overdue** ou **No report**
- Les appareils sous forme de liste (**List**) ou sur une carte (**Map**)
- Un sélecteur **Sensor group**, si le site comporte plusieurs groupes

![Une page de site listant une base et quatre rovers, qui envoient tous des rapports en RTK Fixed (données de démonstration)](/img/screenshots/slide-site.png)

Utilisez la commande de renommage à côté du nom du site ou du groupe de capteurs pour le modifier.

## État des appareils

| État | Signification |
|---|---|
| Reporting | L'appareil a envoyé un rapport lors du dernier cycle et son prochain rapport n'est pas encore attendu |
| Alive · no fix | Un rover a atteint la base mais n'a pas obtenu de position précise lors de ce cycle |
| Missing | La base n'a pas reçu de nouvelles de ce rover. L'état indique combien de cycles il a manqués. |
| Overdue | Aucun rapport n'est arrivé depuis l'échéance du prochain rapport de l'appareil |
| No report yet | L'appareil est enregistré mais n'a jamais transmis de rapport |

Slide envoie des rapports toutes les 6 heures : un appareil qui semble silencieux peut donc simplement être en veille jusqu'au cycle suivant. Vérifiez l'heure **Last sample** avant d'agir. Un ou deux cycles manqués méritent un coup d'œil ; trois ou plus signalent généralement une panne.

## Détails de l'appareil

Sélectionnez un appareil pour ouvrir ses détails. Les onglets sont **Health**, **Movement**, **Battery**, **Connection**, **Firmware** et **Raw files**.

### Santé

![L'onglet Health d'un rover, avec l'historique des rapports, la batterie et le signal du maillage (données de démonstration)](/img/screenshots/slide-device-health.png)

| Section | Valeurs |
|---|---|
| Connectivité | Dernier contact, échéance du prochain rapport, cycles manqués, rapports reçus, perte de paquets. Pour les rovers : l'appareil par lequel ils relaient (**Parent**) et **Hops to base**. |
| Positionnement | Position GNSS, satellites utilisés, précision horizontale et âge des corrections |
| Alimentation | Tension de la batterie au repos, tension en charge et mode d'alimentation |
| Firmware | Version en cours d'exécution |

Les tensions de batterie sont marquées **Uncalibrated** tant que la batterie d'un appareil n'a pas été étalonnée. Considérez-les comme approximatives.

### Déplacement

![L'onglet Movement d'un rover dérivant vers l'est et le nord sur 30 jours (données de démonstration)](/img/screenshots/slide-movement.png)

Le graphique **Ground movement** montre la position d'un rover par rapport à sa référence, en millimètres, sous forme de trois courbes : **East**, **North** et **Up**. Choisissez 7, 30 ou 90 jours.

- Le déplacement correspond à la position du rover moins celle de la base, mesurées lors du même cycle.
- La référence est la première mesure valide du rover. Tout ce qui suit est mesuré par rapport à elle.
- Seules les mesures avec une position précise (RTK Fixed) sont tracées. Les trous signalent des cycles manqués, des mesures sans position précise ou un changement de référence.
- Les mesures individuelles se dispersent jusqu'à environ 2 cm. Jugez le déplacement d'après la tendance sur plusieurs jours, et non d'après un seul point. Voir [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring) pour savoir comment interpréter les résultats.

Passez de **Chart** à **Readings** pour voir chaque mesure avec sa qualité de position et ses horodatages.

### Batterie et connexion

**Battery** trace la tension de la batterie, au repos et en charge. **Connection** trace la force du signal : les rovers indiquent le signal radio de leur maillage, et la base son signal mobile.

## Réinitialiser la référence de déplacement

Réinitialisez la référence lorsqu'un appareil a été volontairement déplacé ou refixé, afin que ce déplacement ne soit pas compté comme un mouvement du sol.

- Pour un rover : ouvrez ses détails, allez dans l'onglet **Movement** et sélectionnez **Reset baseline**.
- Pour tous les rovers d'un groupe de capteurs : sélectionnez **Reset movement baseline** sur la page du site.

La prochaine mesure valide du rover devient le nouveau zéro. Les déplacements antérieurs ne sont plus mesurés par rapport à l'ancienne référence : notez donc les valeurs avant de réinitialiser.

Réinitialisez tout le groupe de capteurs après avoir déplacé la base ou son antenne. Déplacer la base décale le déplacement de chaque rover de la même valeur. Si la base se trouve maintenant à un nouvel endroit, [effectuez d'abord un nouveau levé](/fr/hardware/grillo-slide/installation#effectuer-le-levé-de-la-base) avec son bouton **RESET**, puis réinitialisez la référence.

## Appareils en attente de configuration

Un appareil indiqué **Awaiting setup** a été lié à votre compte mais n'a pas terminé sa configuration dans l'application Grillo Field. Il n'envoie pas de rapports tant que la configuration n'est pas terminée. Les kits sont normalement configurés par Grillo avant l'expédition : contactez donc le support Grillo si un appareil reste dans cet état.
