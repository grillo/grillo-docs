---
title: Démarrage rapide Pulse
---

Testez un Grillo Pulse sur l'établi avant de l'emporter sur site. Cela prend environ 15 minutes et permet de détecter la plupart des problèmes tant qu'ils sont encore faciles à corriger.

:::caution[Avant de brancher quoi que ce soit]
Alimentez le capteur uniquement en 9–16 V CC (12 V nominal), via son connecteur d'alimentation M12. Ne branchez pas de câble USB. N'ouvrez le boîtier que pour brancher le géophone (étape 3), ou à la demande du support Grillo.
:::

```mermaid
flowchart TD
  A[1. Inspecter et noter] --> B[2. L'associer dans Grillo Cloud] --> C[3. Brancher le géophone] --> D{4. Le connecter}
  D -->|Pulse Cellular| E[Monter les antennes cellulaire et GPS]
  D -->|Pulse Ethernet| F[Brancher le câble Ethernet]
  E --> G[5. Mettre sous tension en 9–16 V CC]
  F --> G
  G --> H[6. En ligne dans Grillo Cloud]:::accent --> I[7. Préparer le site]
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

## 3. Brancher le géophone

Le géophone est livré débranché. Faites-le une seule fois, alimentation coupée :

1. Ouvrez le couvercle du boîtier.
2. Branchez le fil JST du géophone sur son connecteur JST de la carte électronique. Enfoncez-le à fond.
3. Ne touchez ni aux ports USB ni à la carte SIM.
4. Refermez le couvercle en vérifiant que le joint est bien en place et qu'aucun fil n'est coincé.

Sans cela, le capteur n'enregistre aucune donnée du géophone (canal `EHZ`).

## 4. Le connecter

**Pulse Cellular**

- [ ] Vissez l'antenne cellulaire sur le connecteur cellulaire SMA, et l'antenne GPS (palet) sur le connecteur GPS SMA.
- [ ] Vérifiez que vous avez une couverture mobile à l'endroit du test.

Si Grillo a fourni la carte SIM, elle est déjà configurée ; il n'y a rien à paramétrer.

**Pulse Ethernet**

- [ ] Branchez le câble M12 vers Ethernet sur le connecteur Ethernet M12, et l'autre extrémité sur un port qui attribue les adresses automatiquement (DHCP).
- [ ] Pour utiliser la synchronisation GPS, vissez l'antenne GPS (palet) sur le connecteur GPS SMA.
- [ ] Assurez-vous que le réseau autorise l'UDP sortant sur les ports 5683 et 5684.

## 5. Mettre sous tension

Branchez le câble d'alimentation M12 vers CC sur le connecteur d'alimentation M12, puis reliez-le à une alimentation 9–16 V CC (12 V nominal) ou à un kit solaire. Le capteur démarre, se connecte et commence à envoyer ses rapports.

- Pulse Ethernet est généralement en ligne en moins d'une minute.
- Pulse Cellular peut mettre jusqu'à 5 minutes la première fois, le temps de s'enregistrer sur le réseau mobile et de régler son horloge.

Les voyants d'état se trouvent à l'intérieur du boîtier et ne sont pas visibles de l'extérieur : utilisez donc Grillo Cloud pour vérifier le capteur.

## 6. Vérifier Grillo Cloud

- [ ] Trouvez le capteur par son identifiant d'appareil ou son code de station.
- [ ] Il affiche **online**.
- [ ] **Last SOH** est récent.
- [ ] Le **Link** est **cell** ou **eth**, selon la version.
- [ ] Une version de firmware est affichée.
- [ ] Pour Pulse Cellular, la force du signal est affichée.

Si une vérification échoue, consultez [Dépannage](/fr/hardware/grillo-pulse/troubleshooting) avant de partir sur le site.

## 7. Préparer le site

- [ ] Prévoyez l'emplacement du capteur, des antennes et des câbles.
- [ ] Emportez un niveau et des fixations adaptées à la surface de montage.
- [ ] Emportez un téléphone pour relever les coordonnées au niveau du capteur.

Poursuivez avec [Installation physique](/fr/hardware/grillo-pulse/physical-installation).
