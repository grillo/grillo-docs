---
title: Grillo Cloud
---

Grillo Cloud, sur [cloud.grillo.io](https://cloud.grillo.io), est l'endroit où vous surveillez vos capteurs Grillo et travaillez avec leurs données : voyez les séismes au moment où ils sont détectés, vérifiez l'état et la connectivité de chaque capteur, parcourez les événements ou les déclenchements, affichez et téléchargez les formes d'onde enregistrées, et suivez les déplacements du terrain sur un versant.

Les kits Grillo Slide relèvent du [forfait Landslide](/fr/dashboard/landslide), qui a ses propres pages.

<video controls preload="metadata" poster="/videos/dashboard/first-look.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/first-look.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/first-look.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/first-look.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/first-look.es.vtt" srclang="es" label="Español" />
</video>

*Un premier aperçu, 49 s, sur des données d'exemple : la carte en direct, la liste des séismes, un séisme, une relecture, et où trouver de l'aide. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

## Ce que vous pouvez faire

Pour les capteurs Grillo Pulse et Grillo One, avec tous les forfaits :

- Voir tous les capteurs dans une seule liste, avec leur état, leur connexion, leur micrologiciel et leur dernier rapport
- Vérifier la connectivité de chaque capteur sur les dernières 24 heures à 90 jours, son signal, ses coupures et redémarrages, et son emplacement
- En tant que propriétaire ou administrateur, associer des capteurs, modifier les informations de leur station et gérer les membres du projet

Ensuite, selon le [forfait](/fr/dashboard/plans) de votre projet :

- **Structural :** Grillo Cloud enregistre des [déclenchements](/fr/dashboard/triggers) lorsque les secousses à vos capteurs dépassent le seuil du projet, et envoie des [alertes de déclenchement](/fr/dashboard/alerts) par e-mail, webhook ou SMS
- **Network :** vos capteurs envoient leurs données sismiques vers [votre propre serveur](/fr/dashboard/data/data-server) ; Grillo Cloud conserve leur état et leur connectivité
- **Seismic et Enterprise :** [détection automatique des séismes](/fr/events), une [carte en direct](/fr/events/live-map), un [catalogue d'événements](/fr/events/event-catalog), des [alertes sismiques](/fr/events/earthquake-alerts) et des [formes d'onde](/fr/dashboard/data/waveforms)
- **Landslide :** vos réseaux Grillo Slide sur une carte, le [déplacement](/fr/dashboard/landslide/movement) de chaque rover, des [alertes glissement de terrain](/fr/dashboard/landslide/alerts) par e-mail et des [données GNSS brutes](/fr/dashboard/landslide/raw-data) sur demande

## Navigation

Les onglets en haut de chaque page dépendent du forfait du projet :

| Forfait | Onglets |
|---|---|
| **Seismic**, **Enterprise** | Live, Sensors, Events, Alerts, Waveforms |
| **Structural** | Live, Sensors, Triggers, Waveforms |
| **Network** | Sensors |
| **Landslide** | Live, Sensors, Movement, Alerts, Raw data |

| Onglet | Utilisez-le pour |
|---|---|
| **Live** | Suivre les stations et les détections de séismes en temps réel, ou relire un événement passé. Voir [Carte en direct](/fr/events/live-map). |
| **Sensors** | Vérifier l'état de chaque capteur, ajouter un capteur et ouvrir la page d'un capteur. Voir [Capteurs](/fr/dashboard/sensors). |
| **Events** | Parcourir les séismes détectés par Grillo Cloud. Voir [Catalogue d'événements](/fr/events/event-catalog). |
| **Alerts** | Voir chaque décision d'alerte sismique et ce qui a été envoyé à votre projet. Voir [Alertes sismiques](/fr/events/earthquake-alerts). |
| **Triggers** | Parcourir les secousses enregistrées par vos capteurs. Voir [Déclenchements](/fr/dashboard/triggers). |
| **Waveforms** | Afficher les formes d'onde enregistrées sous forme de graphiques, et les télécharger. Voir [Formes d'onde](/fr/dashboard/data/waveforms). |

Avec le forfait Landslide, **Live**, **Sensors** et **Alerts** ont leurs propres pages, à côté de **Movement** et **Raw data**. Voir [Forfait Landslide](/fr/dashboard/landslide#onglets).

Les lecteurs voient moins d'onglets, sauf avec le forfait Landslide ; voir [Rôles](/fr/dashboard/organizations#rôles).

À droite des onglets :

- **Connexion :** **Live** tant que le tableau de bord reçoit des mises à jour. Si la connexion est interrompue, elle affiche **Reconnecting** ou **Offline**, et se resynchronise d'elle-même au retour de la connexion. Les pages se mettent à jour à mesure que les données arrivent ; il n'y a rien à actualiser.
- **Sélecteur de projet :** les projets dont vous êtes membre, avec votre rôle et le forfait de chaque projet. Choisissez-en un pour y basculer tout le tableau de bord. Si vous n'êtes membre que d'un projet, seul son nom s'affiche.
- **Menu du compte** (vos initiales) : **Your settings**, **Project settings**, le **Theme** (**System**, **Light** ou **Dark**, mémorisé dans ce navigateur) et **Sign out**.

Toutes les heures dans Grillo Cloud sont en UTC.

## Ce que le support Grillo fait encore

Certaines modifications ne sont pas encore possibles dans le tableau de bord. [Contactez le support Grillo](/fr/support/contact) pour :

- Changer votre forfait, votre facturation ou votre contrat. Voir [Facturation](/fr/dashboard/billing).
- Mettre à jour le micrologiciel d'un capteur. Voir [Mettre à jour le micrologiciel](/fr/dashboard/sensors/firmware-updates).
- Créer un nouveau projet.
