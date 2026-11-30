---
title: Mettre à jour le micrologiciel d'un capteur
sidebar:
  label: Mettre à jour le micrologiciel
---

Les capteurs Grillo peuvent mettre à jour leur micrologiciel à distance (OTA) : le capteur reçoit une version cible, puis la télécharge et l'installe lors de sa prochaine connexion.

:::note[Assuré par le support Grillo pour l'instant]
Grillo Cloud ne permet pas encore de lancer une mise à jour du micrologiciel. [Contactez le support Grillo](/fr/support/contact) avec les Device ID et la version souhaitée, et Grillo programme la mise à jour pour vous.
:::

## Quels capteurs prennent en charge l'OTA

| Capteur | Mise à jour à distance |
|---|---|
| Grillo Pulse avec micrologiciel 1.x | Oui |
| Grillo One | Oui |
| Grillo Pulse actuel, cellulaire et Ethernet (micrologiciel 2.x) | Pas encore. Grillo met à jour ces unités pour vous. |

## Trouver les capteurs dont le micrologiciel est ancien

La colonne **Firmware** du [tableau des capteurs](/fr/dashboard/sensors/table-view) indique la version que chaque capteur a déclarée en dernier. **old** signale un capteur qui utilise une version plus ancienne qu'un autre capteur du même type dans le projet ; survolez-le pour voir la version plus récente.

## Avant de demander une mise à jour

- Le capteur doit être **online**. Un capteur hors ligne reçoit la mise à jour à sa prochaine connexion.
- Assurez-vous que son alimentation est stable. Il ne doit pas être débranché pendant la mise à jour.
- Sur un capteur cellulaire, vérifiez que le signal est stable. Le téléchargement utilise la connexion de données du capteur.
- Mettez d'abord à jour un seul capteur et vérifiez qu'il revient avant de mettre à jour les autres.

## Vérifier le résultat

Le capteur télécharge le micrologiciel, l'installe et redémarre. La mise à jour a réussi lorsque :

- Le capteur est de nouveau **online**, et
- La colonne **Firmware**, ainsi que **Firmware** dans la carte **Hardware** de sa page, affichent la nouvelle version.

Le redémarrage apparaît aussi sous **Restarts** dans sa [Connectivité](/fr/dashboard/sensors/sensor-details#connectivité), et le changement de micrologiciel dans son journal des événements.

## Si la mise à jour n'aboutit pas

- **Micrologiciel inchangé et capteur en ligne :** le capteur est peut-être encore en train de télécharger, surtout sur une liaison cellulaire faible. Laissez-lui plus de temps.
- **Capteur hors ligne après la mise à jour :** vérifiez l'alimentation et la connectivité sur site, puis suivez le guide de dépannage du capteur.
- **Toujours sur l'ancienne version après une heure :** contactez le support avec le Device ID, les versions actuelle et cible, et le moment où la mise à jour a été programmée.
