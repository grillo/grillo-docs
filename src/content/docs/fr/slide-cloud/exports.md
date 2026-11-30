---
title: Exporter les données Slide
sidebar:
  label: Exporter les données
---

Vous pouvez télécharger vos mesures sous forme de fichiers et demander des observations GNSS brutes pour votre propre traitement.

## Exporter les mesures

![La page Exports avec les choix de site et de jeu de données (données de démonstration)](/img/screenshots/slide-exports.png)

1. Ouvrez **Exports**, ou sélectionnez **Export data** sur la page d'un site.
2. Sous **Export from**, choisissez **A sensor group or device**, **A site** ou **Export a whole project instead**. Pour un groupe de capteurs, exportez tous ses appareils ou choisissez-en un.
3. Choisissez ce que vous voulez exporter :

   | Jeu de données | Contenu | Formats |
   |---|---|---|
   | Measurements | Déplacement est, nord et vertical en mm, qualité de la position, référence, batterie | CSV, JSON |
   | Movement and GNSS history | Déplacement, plus les satellites et les détails des corrections | CSV, JSON |
   | Battery and power history | Tension de la batterie au repos et en charge, mode d'alimentation | CSV, JSON |
   | Connection history | Signal du maillage et signal mobile, cycles manqués | CSV, JSON |
   | Device list | Identifiants, noms et rôles des appareils | CSV, JSON |
   | Latest locations | La dernière position de chaque appareil | GeoJSON, JSON |
   | Calculated outlooks | Prévisions que Grillo calcule à partir des mesures, comme la batterie et le prochain rapport | CSV, JSON |

4. Vous pouvez définir **From** et **Before** pour limiter la période. Les heures sont exprimées dans votre heure locale.
5. Sélectionnez **Estimate and request export**. La page affiche le nombre de lignes et la taille estimés.
6. Lorsque l'export est prêt, sélectionnez **Download data**.

Chaque export est accompagné d'un manifeste qui indique ce qui a été inclus et une empreinte SHA-256 du contenu.

Sous **Advanced options**, vous pouvez choisir précisément les colonnes à inclure. **Reset to default fields** rétablit l'ensemble standard. Le lien **API / field dictionary** décrit chaque colonne.

Si la page indique que votre compte n'a pas l'autorisation d'exporter, demandez à Grillo de l'activer.

## Fichiers de mesure d'origine

Chaque mesure du tableau de bord provient d'un rapport envoyé par la base. Pour télécharger ce rapport tel qu'il a été reçu, ouvrez les mesures d'un appareil, sélectionnez **Open immutable source batch**, puis **Download data**. Le fichier est au format CBOR ou JSON. **Copy API request** vous fournit la même requête pour vos propres outils. Cette opération nécessite l'autorisation d'exporter les données techniques.

## Observations GNSS brutes

Pour un traitement indépendant, les appareils peuvent enregistrer des observations GNSS brutes et les envoyer sous forme de fichiers RTCM3.

### Demander des observations brutes

1. Ouvrez le site et choisissez le groupe de capteurs.
2. Développez **Raw observations** sur la page du site.
3. Cochez les appareils à partir desquels enregistrer. Incluez la base et au moins un rover si vous prévoyez de post-traiter une ligne de base.
4. Choisissez la durée pendant laquelle la demande reste active : 1, 2, 6 ou 24 heures.
5. Confirmez la demande.

La base prend en compte la demande lors de son prochain envoi, et les rovers au cycle suivant : les fichiers commencent donc à arriver dans les deux cycles. Avec un cycle de 6 heures, choisissez une durée suffisante pour couvrir les cycles souhaités.

Chaque appareil enregistre un fichier par cycle, d'une durée maximale d'environ 2 minutes. L'enregistrement de données brutes ne remplace jamais la mesure normale de ce cycle.

Pour arrêter avant la fin, sélectionnez **Cancel request**.

### Télécharger les fichiers

Ouvrez les détails d'un appareil et sélectionnez l'onglet **Raw files**, puis **Download RTCM3**.

### Post-traiter les fichiers

Les fichiers contiennent des observations RTCM3 MSM, sans éphémérides. Pour traiter une paire base-rover, vous avez aussi besoin d'un fichier d'éphémérides radiodiffusées pour ce jour-là, par exemple le fichier quotidien de l'[IGS](https://igs.org/data/).

Avec RTKLIB :

1. Convertissez chaque fichier `.rtcm3` en observations RINEX avec `convbin`.
2. Exécutez `rnx2rtkp` en mode statique avec le fichier du rover, le fichier de la base et les éphémérides radiodiffusées.
3. Définissez la position de la base à partir du message 1005 du fichier de la base.

Utilisez des fichiers du même cycle pour la base et le rover.
