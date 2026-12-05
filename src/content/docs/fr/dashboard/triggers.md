---
title: Déclenchements
---

Un déclenchement est une secousse à un capteur qui a dépassé son seuil de déclenchement. Grillo l'enregistre de quelques secondes avant le début de la secousse jusqu'à ce qu'elle s'estompe, avec son accélération maximale du sol (PGA), sa vitesse maximale du sol (PGV), sa durée et sa fréquence dominante.

<video controls preload="metadata" poster="/videos/dashboard/triggers.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/triggers.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/triggers.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/triggers.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/triggers.es.vtt" srclang="es" label="Español" />
</video>

*Déclenchements, 37 s, sur un bâtiment d'exemple : la liste avec les valeurs maximales, les capteurs d'un déclenchement côte à côte, leurs signaux, et le téléchargement miniSEED. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

![La liste Triggers : heure de début, capteurs, PGA maximale, PGV maximale, durée, fréquence dominante et alerte](/img/screenshots/cloud/triggers.png)

Les déclenchements ne sont pas des détections de séismes. Chacun correspond à une secousse à un capteur, quelle qu'en soit la cause : un séisme, des machines, la circulation, le vent, des travaux ou quelqu'un qui heurte le capteur.

**Triggers** est un onglet du [forfait Structural](/fr/modules/structural-health-monitoring). Tous les membres du projet peuvent l'ouvrir.

## La page Triggers

Ouvrez **Triggers** pour voir les secousses enregistrées par vos capteurs, les plus récentes en premier. Les capteurs qui se déclenchent à moins de 10 secondes d'intervalle sont regroupés sur une seule ligne, un **événement de secousse**, de sorte qu'un séisme ressenti par tous les capteurs d'un bâtiment occupe une ligne et non une par capteur.

| Colonne | Signification |
|---|---|
| **Start (UTC)** | Le début de la secousse. **open** signifie qu'elle est toujours en cours |
| **Sensors** | Combien de capteurs du projet se sont déclenchés, et lequel en premier, par exemple **3 of 6 · Roof first**. Pour un seul capteur, son nom |
| **Peak PGA** | La plus grande PGA horizontale parmi les capteurs de l'événement, avec une barre pour l'échelle |
| **Peak PGV** | La plus grande PGV verticale, issue du géophone. **no geophone** pour un capteur qui n'en a pas |
| **Duration** | Combien de temps la secousse est restée au-dessus du seuil |
| **Dom. freq** | La fréquence qui porte le plus d'énergie au pic |
| **Alert** | **sent** si l'[alerte de déclenchement](/fr/dashboard/alerts) du projet a été envoyée, **held** si une alerte était due mais a été retenue. Survolez-la pour voir quel capteur et pourquoi |

Filtrez la liste avec :

- La période : **Last 24 hours**, **Last 7 days** (par défaut), **Last 30 days** ou **Last 90 days**
- **All sensors**, ou un seul capteur
- **Any PGA**, ou un minimum tel que **PGA ≥ 5 mg**

Sélectionnez un en-tête de colonne pour trier selon celle-ci. Sélectionnez **Load more** pour voir des déclenchements plus anciens. Les nouveaux déclenchements apparaissent d'eux-mêmes à leur arrivée.

Sélectionnez une ligne pour ouvrir l'événement de secousse.

### Unités

- **mg** correspond à des millièmes de l'accélération de la pesanteur : 1000 mg = 1 g = 9,81 m/s².
- **PGA** est la résultante horizontale, √(HNE² + HNN²), après un filtrage de 0,5 à 25 Hz qui supprime le décalage et la dérive lente du capteur.
- **PGV** est la vitesse verticale issue du géophone, pour un capteur dont l'échelle du géophone est confirmée. Un capteur sans géophone ne mesure que l'accélération.
- **Sa** est l'accélération spectrale. Voir [Accélération spectrale](#accélération-spectrale).

## Un événement de secousse

Le titre de la page indique l'heure de début en UTC et le nombre de capteurs déclenchés, avec un badge **alert sent** ou **alert held** lorsqu'il y a eu une alerte.

![La page d'un événement de secousse : PGA maximale, PGV, durée et fréquence, les valeurs et l'alerte de chaque capteur, et les formes d'onde de l'archive avec le début et le pic marqués](/img/screenshots/cloud/trigger-page.png)

Les tuiles du haut donnent la **PGA maximale**, la **PGV maximale**, la **durée** et la **fréquence dominante** de l'événement.

**Sensors** contient une ligne par capteur déclenché :

| Colonne | Signification |
|---|---|
| **Sensor** | Le nom du capteur et le code de sa station |
| **PGA H** | PGA horizontale, la résultante des composantes est et nord |
| **PGA E**, **PGA N**, **PGA Z** | PGA sur les axes est, nord et vertical |
| **PGV Z** | PGV verticale issue du géophone |
| **Peak at** | Quand le pic du capteur est survenu, après le début de l'événement |
| **Dur.** | Combien de temps la secousse a duré à ce capteur |
| **Freq** | Sa fréquence dominante |
| **Trigger** | Le réglage de déclenchement avec lequel le capteur fonctionnait, par exemple `H_ANY ≥ 5.0 mg · 60 s / 60 s` (canal, seuil, secondes conservées avant et après) |
| **Alert** | L'alerte de ce capteur : envoyée, et à combien de destinations, ou retenue et pourquoi |

Sous le tableau, une ligne indique combien des autres capteurs du projet ne se sont pas déclenchés.

Tant que l'événement est ouvert, la page se met à jour à mesure que les données des capteurs arrivent.

### Accélération spectrale

L'**Accélération spectrale** (Sa) montre avec quelle force la secousse ferait bouger des structures de différentes périodes propres. Une structure est surtout sollicitée par une secousse proche de sa propre période propre : environ 0,1 s par niveau pour un bâtiment, donc environ 0,3 s pour un bâtiment de trois niveaux et 1,0 s pour un bâtiment de dix niveaux.

Pour chaque capteur, le tableau donne Sa à **0,3 s**, **0,6 s** et **1,0 s**, en mg. Chaque valeur est la réponse maximale d'un oscillateur amorti à 5 %, sur le plus fort des deux axes horizontaux. Survolez une valeur pour voir HNE et HNN séparément. Le graphique à côté, un spectre de réponse, trace les trois capteurs les plus forts ; le tableau les liste tous.

Un **≥** devant une valeur signifie que c'est un minimum : la valeur réelle est au moins celle-ci.

- Le capteur a atteint sa pleine échelle, le pic a donc été écrêté.
- Une partie du déclenchement est tombée dans les 15 premières secondes après le début ou la reprise des données du capteur, après une coupure ou avec une fenêtre pré-événement courte. Le calcul écarte ces 15 secondes.

**non calculée** signifie que tout le déclenchement est tombé dans ces 15 premières secondes. Les déclenchements enregistrés avant l'ajout de l'accélération spectrale affichent **Non calculée pour ces déclenchements**.

### Formes d'onde

Les propriétaires, administrateurs et membres voient aussi **Waveforms from the archive** : un graphique par capteur déclenché sur tout l'événement, du début de la fenêtre pré-événement de chaque déclenchement jusqu'à sa fin. Le début, le pic et la fin sont marqués. Choisissez **HNE**, **HNN** ou **HNZ** pour changer de canal, et zoomez avec **+** et **−** ; **Reset** revient à l'événement entier. Les valeurs sont des counts bruts, tels que les capteurs les ont envoyés.

- **Open in Waveforms →** ouvre l'onglet [Waveforms](/fr/dashboard/data/waveforms) sur le capteur au pic le plus élevé, avec les trois canaux, sur la même fenêtre.
- **miniSEED** ouvre la [boîte de dialogue de téléchargement](/fr/dashboard/data/waveforms#télécharger-les-formes-donde) pour les capteurs déclenchés sur la fenêtre de l'événement, en miniSEED ou CSV.

Les lecteurs voient les valeurs mais pas les formes d'onde.

## Si aucun déclenchement n'apparaît

1. Vérifiez que le capteur est [en ligne](/fr/dashboard/sensors/sensor-status).
2. Vérifiez le seuil dans **Project settings → Triggers**, ou le réglage de déclenchement propre au capteur sur sa page. Voir [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode). Un seuil supérieur aux vibrations normales du site n'enregistre rien tant qu'une vraie secousse n'arrive pas. Pour tester un capteur, tapez fermement sur le côté du boîtier ; un nouveau déclenchement apparaît en une minute environ.
3. Vérifiez les filtres de période, de capteur et de PGA.

Si un capteur enregistre trop de déclenchements, relevez son seuil. **Project settings → Triggers** indique combien des déclenchements des 30 derniers jours chaque seuil aurait conservés. Voir [Choisir un seuil](/fr/dashboard/sensors/recording-mode#choisir-un-seuil).
