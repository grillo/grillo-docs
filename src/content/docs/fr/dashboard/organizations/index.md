---
title: Projets et paramètres
---

Un projet regroupe les capteurs, les événements ou déclenchements, les alertes et les membres d'une équipe. Tout ce que vous voyez dans Grillo Cloud appartient au projet choisi dans le sélecteur de projet, en haut à droite. Si vous êtes membre de plusieurs projets, choisissez-en un autre à cet endroit pour y basculer tout le tableau de bord.

Pour obtenir un nouveau projet, ou pour changer le [forfait](/fr/dashboard/plans) d'un projet, [contactez le support Grillo](/fr/support/contact).

## Paramètres

Ouvrez le menu du compte (vos initiales, en haut à droite) et choisissez **Your settings** ou **Project settings**. Les sections sont listées à gauche.

**Vous**

| Section | Utilisez-la pour |
|---|---|
| **Profile** | Modifier votre nom et votre mot de passe, ainsi que les comptes Google ou Microsoft avec lesquels vous vous connectez. Voir [Vos paramètres](/fr/dashboard/account/creating-account#vos-paramètres). |

**Projet**

| Section | Utilisez-la pour | Qui la voit |
|---|---|---|
| **Members** | Voir qui fait partie du projet ; ajouter et retirer des membres et changer leur rôle ; gérer les invitations en attente. Voir [Ajouter des collègues](/fr/dashboard/organizations/managing-members). | Les membres voient la liste ; les propriétaires et administrateurs la modifient |
| **General** | Renommer le projet, et voir son forfait et son code de réseau | Propriétaires et administrateurs |
| **Sensors** | Associer un capteur par son Device ID, ou en libérer un. Voir [Associer un capteur](/fr/dashboard/sensors/adding-sensor). | Propriétaires et administrateurs |
| **Triggers** | Les réglages de déclenchement du projet : canal, seuil, et durée enregistrée avant et après la secousse. Voir [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode). | Propriétaires, avec le forfait Structural |
| **Trigger alerts** | Qui reçoit des alertes lorsque la secousse atteint le niveau d'alerte, par e-mail, webhook ou SMS. Voir [Alertes de déclenchement](/fr/dashboard/alerts). | Propriétaires et administrateurs, avec le forfait Structural |
| **Earthquake alerts** | Qui reçoit des alertes lorsque Grillo détecte un séisme, et à partir de quelle magnitude. Voir [Alertes sismiques](/fr/events/earthquake-alerts). | Propriétaires et administrateurs, avec les forfaits Seismic et Enterprise |
| **Data destination** | Le serveur vers lequel vos capteurs envoient leurs données sismiques. Voir [Envoyer les données vers votre propre serveur](/fr/dashboard/data/data-server). | Les membres la voient ; les propriétaires et administrateurs la modifient. Forfait Network uniquement |
| **Ownership** | Transférer le projet à un autre membre, ou le supprimer | Propriétaires |

Une section que votre rôle ou votre forfait n'inclut pas n'est pas listée. Si vous l'ouvrez directement, la raison est indiquée.

## Rôles

Chaque personne d'un projet a un rôle.

| Rôle | Peut |
|---|---|
| **Viewer** | Voir **Live**, **Events** et **Alerts** (avec Structural : **Live** et **Triggers**), sans les pages des capteurs ni les formes d'onde. Avec le forfait Network, voir la liste des capteurs. Les lecteurs ne peuvent rien modifier. |
| **Member** | Utiliser toutes les pages et voir la liste des membres. Ne peut pas modifier les paramètres. |
| **Admin** | Tout ce que peut faire un membre, plus ajouter et retirer des membres, renommer le projet, associer, libérer et modifier des capteurs, et configurer les alertes de déclenchement et les alertes sismiques |
| **Owner** | Tout ce que peut faire un administrateur, plus envoyer des réglages aux capteurs, modifier les réglages de déclenchement du projet, nommer quelqu'un d'autre propriétaire, et transférer ou supprimer le projet |

Les propriétaires et les administrateurs changent les rôles dans **Project settings → Members**. Seul un propriétaire peut nommer quelqu'un propriétaire ou changer le rôle d'un autre propriétaire.

## Transférer ou supprimer un projet

Les propriétaires peuvent faire les deux dans **Project settings → Ownership**.

- **Transférer la propriété :** choisissez un membre sous **New owner** et confirmez. Il devient propriétaire, et vous devenez administrateur.
- **Supprimer le projet :** saisissez le nom du projet pour confirmer, puis sélectionnez **Delete project**. Cela supprime le projet et toutes ses adhésions, et ne peut pas être annulé.

## Quitter un projet

Les propriétaires et administrateurs peuvent partir depuis **Project settings → Members** : sélectionnez **Remove** sur votre propre ligne et confirmez **Leave project**. Le dernier propriétaire d'un projet ne peut pas le quitter ; transférez d'abord la propriété.

Membres et lecteurs : demandez à un propriétaire ou un administrateur du projet de vous retirer.
