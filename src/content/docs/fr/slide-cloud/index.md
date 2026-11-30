---
title: Grillo Cloud pour Slide
---

Le tableau de bord Slide, sur [slide.grillo.io](https://slide.grillo.io), affiche les mesures de vos kits Grillo Slide : le déplacement de chaque rover et l'état de chaque appareil.

Il est distinct de [cloud.grillo.io](https://cloud.grillo.io), qui est destiné à Grillo Pulse et Grillo One.

![La page Sites de Grillo Cloud pour Slide, montrant un site dont cinq appareils envoient des rapports (données de démonstration)](/img/screenshots/slide-sites.png)

Les captures d'écran de cette section utilisent des données de démonstration.

## Se connecter

Grillo crée votre compte et vous envoie vos identifiants. Il n'y a pas d'inscription en libre-service.

1. Ouvrez [slide.grillo.io](https://slide.grillo.io).
2. Saisissez votre adresse e-mail et votre mot de passe.

Vous pouvez aussi sélectionner **Send sign-in link instead** pour recevoir un lien à usage unique par e-mail. Pour définir un nouveau mot de passe, utilisez l'option de réinitialisation de la page de connexion et suivez le lien reçu par e-mail.

Le même compte vous permet de vous connecter à l'application Grillo Field, disponible dès maintenant sur Android ; la version iPhone arrive bientôt.

## Organisation de vos appareils

```text
Project
└── Site
    └── Sensor group
        ├── Base
        └── Rovers
```

- Un **projet** est le compte de votre organisation. Vous ne voyez que vos propres projets.
- Un **site** est un emplacement que vous surveillez.
- Un **groupe de capteurs** est une base et ses rovers.

## Navigation

| Page | Utilisation |
|---|---|
| **Sites** | Voir tous vos sites, avec le nombre d'appareils qui envoient des rapports et en retard. Ouvrez un site pour voir ses appareils. Si votre compte peut créer des sites, **Add site** crée un nouveau site avec un groupe de capteurs, prêt à recevoir les appareils configurés dans Grillo Field. |
| **Devices** | Rechercher n'importe quel appareil de vos sites par nom, identifiant imprimé ou site, dans un tableau (**Table**) ou sur une carte (**Map**). |
| **Exports** | Télécharger les données de déplacement, de batterie et de localisation. |
| **Settings** | Ouvrir votre compte et vos jetons d'API. |

## Ce que votre compte peut faire

Grillo définit ce que chaque compte peut faire. Selon le vôtre, certaines de ces actions peuvent être absentes :

| Action | Autorisation requise |
|---|---|
| Renommer des sites et des groupes de capteurs, ajouter un site | Gérer les sites |
| Réinitialiser une référence de déplacement | Gérer les références |
| Exporter les mesures | Exporter les données |
| Demander et télécharger des fichiers GNSS bruts, télécharger les fichiers de mesure d'origine | Exporter les données techniques |
| Créer des jetons d'API | Gérer les jetons d'API |
| Configurer et associer des appareils dans Grillo Field | Configurer les appareils |

S'il manque un bouton attendu, ou si une page indique que vous n'avez pas l'autorisation, demandez au support Grillo de modifier votre compte.

## Guides

- [Sites et appareils](/fr/slide-cloud/sites-and-devices) — lire les déplacements et l'état des appareils
- [Exporter les données](/fr/slide-cloud/exports) — télécharger les mesures et les fichiers GNSS bruts
- [Firmware et accès API](/fr/slide-cloud/firmware-and-api)
- [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring) — comment interpréter les résultats de déplacement

## Pas encore disponible

- Alertes automatiques de glissement de terrain
- Invitation d'autres utilisateurs depuis le tableau de bord. Demandez au support Grillo d'ajouter un collègue.
- Déplacement d'un groupe de capteurs d'un site à un autre
