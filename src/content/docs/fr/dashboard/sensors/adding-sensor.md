---
title: Associer un capteur
---

Lorsque votre Grillo Pulse ou Grillo One arrive, associez-le dans Grillo Cloud. L’association ajoute le capteur à votre projet, afin qu'il apparaisse dans votre liste de capteurs.

Chaque capteur Grillo est enregistré dans l'inventaire de Grillo en usine ; il n'y a donc rien à configurer au préalable : vous avez seulement besoin de son Device ID. L’association ne connecte pas le capteur à Internet ; cela fait partie de l'[installation du matériel](#étapes-suivantes).

Les propriétaires et administrateurs du projet peuvent associer des capteurs.

<video controls preload="metadata" poster="/videos/dashboard/adding-a-sensor.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/adding-a-sensor.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.es.vtt" srclang="es" label="Español" />
</video>

*Ajouter un capteur, 40 s, sur des données d'exemple : le rattacher par son Device ID, indiquer où il est, attendre son premier rapport. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

## Avant de commencer

Vous avez besoin du Device ID du capteur, à 12 caractères, par exemple `A0B1C2D3E4F5`. Il est imprimé sur l'étiquette du capteur. Notez-le avant de fermer ou d'installer le boîtier.

## Ajouter le capteur

1. Choisissez le bon projet dans le sélecteur de projet.
2. Ouvrez **Sensors** et sélectionnez **Add sensor**. (**Project settings → Sensors** comporte le même bouton **Add sensor**.)
3. **Claim** : saisissez le Device ID complet et sélectionnez **Claim**.
4. **Place it** : dans un projet Structural, choisissez d'abord **Sur quelle structure est-il ?** et la **Position sur la structure** du capteur (voir [Structures](/fr/dashboard/structures)), puis sélectionnez **Suivant**. Saisissez le **Name**, la **Fixation**, la **Latitude**, la **Longitude** et l'**Elevation** de la station, puis sélectionnez **Save and enable**. Sur place, **Use my location** renseigne la position depuis votre téléphone ou votre navigateur. Si vous n'êtes pas encore sur le site, sélectionnez **Place later**.
5. **First report** : la boîte de dialogue attend le premier rapport d'état du capteur. Un capteur envoie un rapport une à deux minutes après avoir été alimenté avec une connexion réseau. Vous pouvez fermer la boîte de dialogue ; le capteur apparaît dans la liste à l'arrivée de son rapport.

Sélectionnez **Add another** pour associer le capteur suivant.

L’association crée la station du capteur, nommée avec le code de réseau de votre projet et les quatre derniers caractères du Device ID, par exemple `HT.E4F5`. Voir [Codes de réseau et de station](/fr/dashboard/networks/creating-network).

## Positionner la station

Tant qu'une station n'a pas de position, elle est **not placed** : Grillo stocke ses données, mais la détection des séismes l'ignore. Pour la positionner plus tard, ouvrez la page du capteur et sélectionnez **Edit**. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor).

Saisissez la position du site d'installation, et non celle d'un établi ou d'un bureau.

## Erreurs courantes

| Message | Que faire |
|---|---|
| *ID* isn't in Grillo's inventory. Check the full id on the device's label. | Vérifiez les 12 caractères. Si l'identifiant est correct et toujours introuvable, [contactez le support Grillo](/fr/support/contact). |
| *ID* already belongs to a project. Ask Grillo to move it. | Un autre projet détient le capteur. [Contactez le support Grillo](/fr/support/contact). |

## Libérer un capteur

Ouvrez **Project settings → Sensors**, sélectionnez **Unclaim** à côté de l'appareil, puis **Back to inventory** pour confirmer. Les propriétaires et administrateurs peuvent libérer un capteur.

La libération retire le capteur de votre projet et le renvoie dans l'inventaire de Grillo. Elle ne réinitialise pas le capteur lui-même.

## Étapes suivantes

1. Connectez le matériel : [Grillo Pulse](/fr/hardware/grillo-pulse) ou [Grillo One](/fr/hardware/grillo-one).
2. [Vérifiez qu'il est en ligne](/fr/dashboard/sensors/sensor-status).
