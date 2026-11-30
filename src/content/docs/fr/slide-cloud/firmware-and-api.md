---
title: Firmware et accès API
---

## Mises à jour du firmware

Le firmware Slide est mis à jour à distance. Personne n'a besoin de se rendre sur le site.

- La **base** télécharge sa mise à jour en LTE après avoir envoyé ses mesures.
- La base transmet ensuite la mise à jour aux **rovers** via le maillage radio pendant un cycle, à tous en même temps.
- Une nouvelle version reste à l'essai jusqu'à ce qu'elle prouve qu'elle peut toujours transmettre des mesures. Si ce n'est pas le cas, l'appareil revient de lui-même à la version précédente, le signale et refuse désormais cette version.

Les mises à jour sont transmises pendant les cycles normaux de 6 heures : un déploiement met donc un ou deux cycles à atteindre chaque appareil. Les mises à jour ne s'exécutent que si l'appareil dispose d'assez de batterie et de stockage.

### Voir la version d'un appareil

Ouvrez les détails de l'appareil et sélectionnez l'onglet **Firmware**. **Running firmware** indique la version installée, et **Updates** liste chaque mise à jour avec son état pour chaque appareil.

### Déployer une mise à jour

Les mises à jour du firmware sont lancées par un responsable des versions (release manager). Si votre compte n'en est pas un, l'onglet Firmware indique que vous pouvez uniquement consulter l'état du firmware, et Grillo déploie les mises à jour pour vous.

Si vous êtes responsable des versions :

1. Ouvrez le site, sélectionnez les appareils à mettre à jour et ouvrez **Firmware**.
2. Choisissez un **Release channel** (**Stable**, **Pilot canary** ou **Development**) et sélectionnez une version dans **Compatible releases**.
3. Sélectionnez **Review update**, vérifiez la liste des cibles et confirmez.
4. Vous pouvez approuver vous-même un déploiement de développement. Les autres versions doivent être approuvées par un autre responsable des versions avant d'être déployées.

Pendant une mise à jour, vous pouvez la suspendre (**Pause**) et la reprendre (**Resume**), ou annuler les mises à jour en attente (**Cancel pending updates**). L'annulation arrête les appareils qui n'ont pas encore commencé ; elle n'interrompt pas une installation déjà en cours.

## Jetons d'API

Pour lire vos données depuis vos propres outils, créez un jeton d'API personnel.

1. Ouvrez **Settings** et sélectionnez **Manage API tokens**.
2. Saisissez un **Token name**.
3. Choisissez l'**Authorized scope** et les capacités en lecture seule dont le jeton a besoin.
4. Choisissez sa date d'expiration. Les jetons durent au maximum 90 jours.
5. Créez le jeton et sélectionnez **Copy secret**.

Le secret n'est affiché qu'une seule fois. Enregistrez-le immédiatement dans un gestionnaire de mots de passe ou un coffre de secrets ; si vous le perdez, révoquez le jeton et créez-en un nouveau.

Les jetons sont en lecture seule et limités à la portée choisie. Sélectionnez **Revoke** pour désactiver un jeton immédiatement.

Sur les pages qui le proposent, **Copy API request** vous fournit la requête correspondant aux données que vous consultez, et le lien **API / field dictionary** de la page Exports décrit les champs.
