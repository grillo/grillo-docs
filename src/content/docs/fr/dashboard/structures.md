---
title: Structures
---

Avec le [forfait Structural](/fr/modules/structural-health-monitoring), un projet peut lister les bâtiments, ponts, barrages et autres structures qu'il surveille. Chaque capteur est placé sur une structure, à une position, par exemple **Toit** ou **Étage 12**. La page **Capteurs** affiche alors les capteurs de chaque structure ensemble, du haut vers le bas.

Tous les membres du projet voient les structures. Les propriétaires et les administrateurs peuvent les ajouter, les modifier et les supprimer.

## Types de structure

Chaque structure est de l'un de ces types. Le type définit ce que vous pouvez enregistrer à son sujet et les positions qu'un capteur peut y occuper.

| Type | Ce que vous pouvez enregistrer | Positions |
|---|---|---|
| **Bâtiment** | Type de structure, niveaux, sous-sols, année de construction, usage | Toit, Étage *n*, Rez-de-chaussée, Sous-sol *n*, Champ libre |
| **Pont** | Type de pont, travées, année de construction | Tablier, travée *n* ; Pile *n* ; Culée ; Champ libre |
| **Barrage** | Type de barrage, hauteur, année de construction, niveaux de conception OBE et MDE (mg) | Crête, Culée, Fondation ou galerie, Champ libre |
| **Tour ou cheminée**, **Tunnel**, **Structure industrielle**, **Autre** | Hauteur (longueur pour un tunnel), année de construction | Sommet, Ailleurs, Base, Champ libre |

Le type de structure d'un bâtiment est **Bois**, **Ossature acier**, **Ossature béton**, **Voiles béton**, **Maçonnerie armée** ou **Maçonnerie non armée ou chaînée**.

**Champ libre** désigne un capteur posé au sol près de la structure, à distance d'elle, qui enregistre la secousse que la structure a reçue. **Ailleurs** désigne tout autre endroit ; décrivez-le dans le champ **Fixation** du capteur.

Toutes les informations sont facultatives : laissez celles que vous ne connaissez pas sur **Je ne sais pas**.

## Ajouter une structure

Ouvrez **Paramètres du projet → Structures** et sélectionnez **Ajouter une structure**. Ensuite :

1. Choisissez le **Type** et saisissez un nom, par exemple `Pont nord` ou `Clinique`.
2. Si vous le souhaitez, saisissez **Où elle se trouve**, en latitude et longitude. Un capteur que vous ajoutez à la structure y commence.
3. Remplissez **Ce que vous savez d'elle**.
4. Sélectionnez **Enregistrer**.

Vous pouvez aussi créer une structure lorsque vous [associez un capteur](/fr/dashboard/sensors/adding-sensor) ou le [modifiez](/fr/dashboard/sensors/configuring-sensor) : choisissez **Nouvelle structure** sous **Sur quelle structure est-il ?**.

**Paramètres du projet → Structures** liste chaque structure avec son type, son nombre de capteurs et ce que l'on sait d'elle. Sélectionnez **Modifier la structure** pour en changer une, ou **Supprimer la structure** dans sa boîte de dialogue pour la supprimer. Ses capteurs restent dans le projet, sur aucune structure.

## Placer un capteur sur une structure

Lorsque vous associez un capteur, Grillo demande **Sur quelle structure est-il ?** : une structure existante, une **Nouvelle structure**, ou **Sur aucune structure**. La dernière structure choisie est proposée pour le capteur suivant. Choisissez ensuite sa **Position sur la structure**, avec un numéro lorsque la position en a un (un étage, une travée, une pile).

Pour la changer plus tard, ouvrez la page du capteur et sélectionnez **Edit**. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor).

## Capteurs par structure

Sur la page **Capteurs**, les capteurs sont groupés par structure. L'en-tête de chaque groupe donne le nom et le type de la structure, combien de ses capteurs sont en ligne, et quand elle a été secouée pour la dernière fois, avec **Modifier la structure** pour les propriétaires et les administrateurs. Dans un groupe, les capteurs sont listés du haut vers le bas, jusqu'au champ libre. Les capteurs qui ne sont sur aucune structure viennent en dernier, sous **Sur aucune structure**.

Désactivez **Grouper par structure** pour voir une seule liste, avec une colonne **Position** qui indique la structure. Utilisez **Toutes les structures** pour afficher une seule structure, ou les capteurs qui ne sont sur aucune. Voir [Tableau des capteurs](/fr/dashboard/sensors/table-view).

Chaque [déclenchement](/fr/dashboard/triggers) est enregistré avec la structure sur laquelle se trouvait son capteur au moment de l'enregistrement.
