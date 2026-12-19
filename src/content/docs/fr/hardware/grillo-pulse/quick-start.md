---
title: Démarrage rapide Pulse
---

Testez un Grillo Pulse sur l'établi avant de l'emporter sur site. Cela prend environ 15 minutes et permet de détecter la plupart des problèmes tant qu'ils sont encore faciles à corriger.

:::caution[Avant de brancher quoi que ce soit]
Alimentez le capteur uniquement en 9–16 V CC (12 V nominal), via son connecteur d'alimentation M12. N'ouvrez pas le boîtier : tout ce qui se trouve à l'intérieur est branché en usine. La seule exception est l'installation de votre propre carte SIM dans Pulse Cellular ; voir [Cellulaire et SIM](/fr/hardware/grillo-pulse/sim-card-setup).
:::

```mermaid
flowchart TD
  A[1. Inspecter et noter] --> B[2. L'associer dans Grillo Cloud] --> D{3. Le connecter}
  D -->|Pulse Cellular| E[Monter l'antenne GNSS]
  D -->|Pulse Ethernet| F[Brancher le câble Ethernet]
  E --> G[4. Mettre sous tension en 9–16 V CC]
  F --> G
  G --> H[5. En ligne dans Grillo Cloud]:::accent --> I[6. Préparer le site]
  classDef accent stroke-width:2px
```

## 1. Inspecter et noter

- [ ] Vérifiez s'il s'agit d'un Pulse Cellular ou d'un Pulse Ethernet.
- [ ] Notez l'identifiant de l'appareil (Device ID) à 12 caractères figurant sur l'étiquette.
- [ ] Photographiez l'étiquette et son QR code.
- [ ] Vérifiez que le boîtier, les connecteurs et les accessoires ne sont pas endommagés, et comparez-les à votre bordereau de livraison. Voir [Contenu de la boîte](/fr/hardware/grillo-pulse/whats-in-the-box).

Arrêtez-vous et [contactez le support](/fr/support/contact) si un élément est endommagé, manquant ou ne correspond pas à votre commande.

## 2. L'associer dans Grillo Cloud

1. Connectez-vous sur [cloud.grillo.io](https://cloud.grillo.io).
2. Sélectionnez votre projet dans le sélecteur de projet.
3. Ouvrez **Sensors** et sélectionnez **Add sensor**.
4. Saisissez l'identifiant complet de l'appareil et sélectionnez **Claim**.
5. Saisissez la position de la station, ou sélectionnez **Place later** si vous n'êtes pas encore sur le site.

Le capteur apparaît dans la liste avec l'état **not seen**. C'est normal tant qu'il n'est pas alimenté et connecté.

## 3. Le connecter

**Pulse Cellular**

- [ ] Vissez l'antenne GNSS (palet) sur la prise SMA marquée `gps`. L'antenne cellulaire est intégrée.
- [ ] Vérifiez que vous avez une couverture mobile à l'endroit du test.

Si Grillo a fourni la carte SIM, elle est déjà configurée ; il n'y a rien à paramétrer.

**Pulse Ethernet**

- [ ] Branchez le câble M12 vers Ethernet sur le connecteur Ethernet M12, et l'autre extrémité sur un port qui attribue les adresses automatiquement (DHCP).
- [ ] Pour utiliser la synchronisation GNSS, vissez l'antenne GNSS (palet) sur le connecteur GNSS SMA.
- [ ] Assurez-vous que le réseau autorise l'UDP sortant sur les ports 5683 et 5684.

## 4. Mettre sous tension

Branchez le câble d'alimentation M12 vers CC sur le connecteur d'alimentation M12, puis reliez-le à une alimentation 9–16 V CC (12 V nominal) ou à un kit solaire. Le capteur démarre, se connecte et commence à envoyer ses rapports.

- Pulse Ethernet est généralement en ligne en moins d'une minute.
- Pulse Cellular peut mettre jusqu'à 5 minutes la première fois, le temps de s'enregistrer sur le réseau mobile et de régler son horloge.

Observez le voyant d'état côté connecteurs, à côté de la prise GNSS : voir [Voyant d'état](/fr/hardware/grillo-pulse/troubleshooting#voyant-détat). Confirmez ensuite dans Grillo Cloud.

## 5. Vérifier Grillo Cloud

- [ ] Trouvez le capteur par son identifiant d'appareil ou son code de station.
- [ ] Il affiche **online**.
- [ ] **Last SOH** est récent.
- [ ] Le **Link** est **cell** ou **eth**, selon la version.
- [ ] Une version de firmware est affichée.
- [ ] Pour Pulse Cellular, la force du signal est affichée.

Si une vérification échoue, consultez [Dépannage](/fr/hardware/grillo-pulse/troubleshooting) avant de partir sur le site.

## 6. Préparer le site

- [ ] Prévoyez l'emplacement du capteur, des antennes et des câbles.
- [ ] Emportez un niveau et des fixations adaptées à la surface de montage.
- [ ] Emportez un téléphone pour relever les coordonnées au niveau du capteur.

Poursuivez avec [Installation physique](/fr/hardware/grillo-pulse/physical-installation).
