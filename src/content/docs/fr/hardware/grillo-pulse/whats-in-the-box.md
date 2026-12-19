---
title: "Contenu de la boîte Grillo Pulse"
sidebar:
  label: "Contenu de la boîte"
---

Un Grillo Pulse est livré sous la forme du capteur dans son boîtier. Les câbles, les antennes et les kits solaires sont des accessoires : le reste du contenu dépend donc de votre commande. Comparez le contenu de la boîte à votre bordereau de livraison avant d'associer ou d'installer le capteur.

## Le capteur

Chaque boîte Pulse contient le capteur : une coque en plastique IP67 vissée sur une plaque de base en acier noir. Le géophone, l'accéléromètre et, sur Pulse Cellular, l'antenne cellulaire se trouvent tous à l'intérieur, branchés et prêts. Vous n'avez pas besoin de l'ouvrir.

Tout le reste se branche côté connecteurs :

![Le côté connecteurs du Pulse : une prise SMA pour l'antenne GNSS, le voyant d'état, une prise Ethernet M12 et un connecteur 12 V CC M12, marqués gps, eth et dc 12v. Pulse Cellular n'a pas de prise eth.](/img/products/grillo-pulse-connectors.webp)

| Connecteur | Pulse Cellular | Pulse Ethernet |
|---|---|---|
| M12 à 4 broches, alimentation (entrée 9–16 V CC, 12 V nominal) | ✓ | ✓ |
| SMA, antenne GNSS | ✓ | ✓ |
| M12, Ethernet | | ✓ |

La version, Cellular ou Ethernet, figure sur votre commande et sur l'étiquette du boîtier.

## Accessoires

Les accessoires sont indiqués séparément sur votre commande. Si un article ne figure pas sur votre bordereau de livraison, c'est qu'il n'a pas été commandé.

| Accessoire | Pour | Fonction |
|---|---|---|
| Câble d'alimentation M12 vers CC | Les deux versions | Relie le connecteur d'alimentation M12 à une alimentation 12 V CC ou à un kit solaire |
| Antenne GNSS (palet) | Les deux versions | Se branche sur le connecteur GNSS SMA, pour la synchronisation GNSS |
| Câble M12 vers Ethernet | Pulse Ethernet | Relie le connecteur Ethernet M12 à votre réseau |
| Kit solaire pour enregistrement continu | Les deux versions | Panneau solaire et batterie pour un capteur autonome qui enregistre en permanence |
| Kit solaire pour enregistrement sur déclenchement | Les deux versions | Panneau solaire et batterie pour un capteur autonome qui enregistre sur déclenchement, par exemple pour la surveillance de l'état des structures |

Si votre commande comprend une carte SIM Grillo et un forfait de données, Grillo installe et configure la carte SIM avant l'expédition. Voir [Cellulaire et SIM](/fr/hardware/grillo-pulse/sim-card-setup).

La visserie de fixation n'est pas incluse, sauf si elle figure sur votre bordereau de livraison.

## Points à vérifier

1. La coque, la plaque de base, les connecteurs et les éventuels accessoires ne sont pas endommagés.
2. Vous savez de quelle version il s'agit : **Pulse Cellular** ou **Pulse Ethernet**.
3. L'identifiant de l'appareil (Device ID) à 12 caractères figure sur l'étiquette, par exemple `A0B1C2D3E4F5`. Le QR code de l'étiquette contient le même identifiant.
4. Chaque accessoire de votre bordereau de livraison est dans la boîte.

Photographiez l'étiquette et le QR code avant l'installation. Une fois le capteur fixé, l'étiquette peut être difficile d'accès.

## Arrêtez-vous et contactez le support si

- Vous ne pouvez pas déterminer de quelle version il s'agit.
- Un connecteur ou un câble ne correspond pas à son étiquette.
- La coque, la plaque de base ou un joint de connecteur est endommagé.
- L'identifiant de l'appareil est absent ou illisible.
- Un élément de votre bordereau de livraison est manquant.

Étape suivante : [associer le capteur dans Grillo Cloud](/fr/hardware/grillo-pulse/provisioning).
