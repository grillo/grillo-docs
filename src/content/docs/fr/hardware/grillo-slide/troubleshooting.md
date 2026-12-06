---
title: Dépannage de Grillo Slide
sidebar:
  label: Dépannage
---

Les appareils Slide sont en veille entre les cycles : la plupart des vérifications impliquent donc d'attendre le créneau de 6 heures suivant : 00:00, 06:00, 12:00 ou 18:00 UTC.

## Application Grillo Field

| Problème | Que faire |
|---|---|
| Le QR code ne se scanne pas | Sélectionnez **Enter code manually** et saisissez l'identifiant `slide-…` imprimé sur l'étiquette. |
| L'application ne se connecte pas à la base | Éteignez puis rallumez la base, puis maintenez le bouton **SETUP** (sur la carte, sous le support de batterie, capot retiré) enfoncé pendant 2 secondes dans les 10 secondes suivant la mise sous tension. Le Bluetooth reste actif pendant 2 minutes. Gardez le téléphone à proximité, avec le Bluetooth activé et les autorisations de l'application accordées. |
| « Nothing is available for your account » | Vous êtes connecté avec un compte qui n'a pas accès au kit. Vérifiez l'adresse e-mail ou contactez le support Grillo. |
| L'application n'est pas dans la boutique de votre téléphone | Grillo Field est pour l'instant disponible sur Android, et s'installe à partir du lien que Grillo vous envoie. La version iPhone arrive bientôt. |

## Rien n'arrive sur le tableau de bord

1. Attendez que le créneau de 6 heures suivant soit passé, puis actualisez.
2. Vérifiez que la base est alimentée et que son panneau solaire est branché.
3. Vérifiez que la carte SIM est active, dispose de données et a une couverture au niveau de la base.
4. [Configurez à nouveau l'APN](/fr/hardware/grillo-slide/sim-and-apn). Un APN incorrect bloque tous les envois et ne peut pas être corrigé à distance.

Si la base ne peut pas envoyer de données, les mesures des rovers n'atteignent pas non plus le tableau de bord.

## Un rover est manquant ou en retard

- Vérifiez son alimentation et son panneau solaire.
- Vérifiez que son antenne GNSS est branchée.
- Vérifiez qu'il est à portée radio de la base ou d'un autre rover. Essayez de le rapprocher pendant un cycle pour le confirmer.
- Si vous avez mis les appareils sous tension dans le mauvais ordre, attendez le créneau suivant. Tous les appareils se retrouvent au prochain créneau de 6 heures.

## Un rover envoie des rapports mais n'affiche aucune valeur de déplacement

Le rover a atteint la base mais n'a pas obtenu de position précise pendant ce cycle. Il renonce à obtenir une position précise au bout de 7 minutes.

- Donnez à son antenne une vue plus dégagée sur le ciel.
- Vérifiez que la base a aussi une vue dégagée sur le ciel ; les rovers dépendent de ses corrections.
- Regardez le cycle suivant. Une seule position précise manquée n'est pas une panne.

## Le déplacement semble incorrect

- **Tous les rovers ont sauté de la même valeur :** la base ou son antenne a bougé. Remettez-la en place ou fixez-la, retirez le capot et appuyez sur le bouton **RESET** de la base pour [effectuer un nouveau levé](/fr/hardware/grillo-slide/installation#effectuer-le-levé-de-la-base), puis [réinitialisez la référence](/fr/dashboard/landslide/sensors#réinitialiser-la-référence-dun-rover) de chaque rover.
- **Un seul rover a sauté :** vérifiez son support et son antenne, puis réinitialisez la référence de ce rover.
- **Les mesures se dispersent d'un ou deux centimètres :** c'est normal pour des mesures individuelles. Observez la tendance sur plusieurs jours.

## Contacter le support

[Contactez le support Grillo](/fr/support/contact) en indiquant :

- L'identifiant `slide-…` figurant sur l'étiquette de l'appareil
- Les noms de votre projet et de votre réseau
- L'heure du dernier rapport sur le tableau de bord
- Votre fournisseur de carte SIM et l'APN, pour les problèmes liés à la base
- Des photos de l'installation
