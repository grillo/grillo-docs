---
title: Forfait Landslide
---

Le forfait Landslide est le forfait Grillo Cloud pour [Grillo Slide](/fr/hardware/grillo-slide). Il montre la distance et la vitesse de déplacement de chaque rover sur votre versant, l'état de chaque appareil, et des alertes lorsqu'un rover se déplace ou qu'un appareil se tait.

![La page Live d'un projet Landslide : la carte du réseau avec la base, quatre rovers, leurs liaisons maillées et leurs flèches de déplacement sur 7 jours, et le dernier cycle à côté (données de démonstration)](/img/screenshots/cloud/landslide-live.png)

Les captures d'écran de cette section utilisent des données de démonstration.

## Se connecter

Les projets Landslide se trouvent dans le même Grillo Cloud que tous les autres forfaits. Connectez-vous sur [cloud.grillo.io](https://cloud.grillo.io) avec votre compte Grillo Cloud. Grillo crée votre projet et vous invite ; voir [Créer un compte](/fr/dashboard/account/creating-account).

Un projet est au forfait Landslide dès sa création, et son forfait ne change pas. Si vous avez aussi des capteurs Grillo Pulse ou Grillo One, ils sont dans un projet distinct : passez de l'un à l'autre avec le sélecteur de projet.

## Organisation de vos appareils

```text
Projet (forfait Landslide)
└── Réseau
    ├── Base
    └── Rovers (jusqu'à 8)
```

- Un **réseau** est une base et ses rovers : un kit Grillo Slide.
- Les réseaux et leurs appareils sont configurés sur le terrain avec l'[application Grillo Field](#application-grillo-field). Un réseau apparaît dans Grillo Cloud après le premier envoi de sa base.
- Si le projet compte plusieurs réseaux, un sélecteur **Network** apparaît à côté du sélecteur de projet. Toutes les pages affichent le réseau choisi. Ce choix est mémorisé dans ce navigateur.

Chaque appareil se réveille et transmet une fois par cycle de 6 heures, à 00:00, 06:00, 12:00 et 18:00 UTC. Toutes les heures dans Grillo Cloud sont en UTC.

## Onglets

| Onglet | Utilisez-le pour |
|---|---|
| **Live** | Voir le réseau sur une carte, le dernier cycle, le déplacement de chaque rover depuis sa référence et ce qui a changé récemment. Voir [Live](/fr/dashboard/landslide/live). |
| **Sensors** | Vérifier l'état, la position, le signal et la batterie de chaque appareil, les cycles des 7 derniers jours, et ouvrir la page d'un appareil avec ses graphiques de déplacement. Voir [Capteurs](/fr/dashboard/landslide/sensors). |
| **Movement** | Comparer le déplacement de tous les rovers sur un même graphique et télécharger les valeurs. Voir [Mouvement](/fr/dashboard/landslide/movement). |
| **Alerts** | Voir les alertes ouvertes et leur historique, et régler les seuils et les destinataires des e-mails. Voir [Alertes](/fr/dashboard/landslide/alerts). |
| **Raw data** | Demander des observations GNSS brutes et les télécharger pour le post-traitement. Voir [Données brutes](/fr/dashboard/landslide/raw-data). |

L'indicateur de connexion, le sélecteur de projet et le menu du compte fonctionnent comme avec tous les forfaits. Voir [Grillo Cloud](/fr/dashboard#navigation).

## Ce que chaque rôle peut faire

Tous les rôles voient les cinq onglets.

| Action | Lecteur | Membre | Administrateur | Propriétaire |
|---|:-:|:-:|:-:|:-:|
| Voir toutes les pages, télécharger les CSV et les fichiers bruts | ✓ | ✓ | ✓ | ✓ |
| Renommer un appareil, réinitialiser la référence d'un rover | | | ✓ | ✓ |
| Demander des données brutes | | | ✓ | ✓ |
| Activer ou désactiver les alertes, modifier les seuils et les destinataires | | | ✓ | ✓ |
| Associer et configurer des appareils dans Grillo Field | | | ✓ | ✓ |
| Gérer les membres | | | ✓ | ✓ |

Voir [Rôles](/fr/dashboard/organizations#rôles) pour le reste de ce que chaque rôle fait dans un projet.

## Application Grillo Field

Les appareils sont associés et configurés avec l'application **Grillo Field**, disponible sur Android, la version iPhone arrivant bientôt. Connectez-vous avec l'adresse e-mail et le mot de passe de votre compte Grillo Cloud. La configuration des appareils demande le rôle de propriétaire ou d'administrateur du projet.

- Connectez-vous avant de partir sur le terrain : la connexion demande du réseau mobile.
- Une réinitialisation ou un changement de mot de passe déconnecte le téléphone. Reconnectez-vous et reprenez où vous en étiez.

## Mises à jour du firmware

Grillo gère le firmware de Slide et le met à jour à distance ; personne n'a besoin de se rendre sur le site. La base se met à jour en premier, lors de son prochain envoi. Les rovers suivent dès que la base signale que son nouveau firmware tourne : la base le leur transmet par le maillage radio. La page d'un appareil indique la version qu'il exécute.
