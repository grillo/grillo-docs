---
title: Vérifier l'état d'un capteur
---

Utilisez la page **Sensors** et la page du capteur pour vérifier que Grillo Cloud reçoit bien les données d'un capteur.

<video controls preload="metadata" poster="/videos/dashboard/sensor-health.fr.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/sensor-health.fr.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.es.vtt" srclang="es" label="Español" />
</video>

*Vérifier l'état d'un capteur, 43 s, sur des données d'exemple : filtrer la liste par état, ouvrir un capteur, lire sa connectivité, ses événements, sa connexion et sa station. Commentaire en français ; sous-titres en français, anglais et espagnol (CC dans le lecteur).*

## États

La colonne **State** provient des rapports d'état du capteur, qu'il envoie au moins toutes les minutes :

| État | Signification |
|---|---|
| **online** | Un rapport d'état est arrivé au cours des 2 dernières minutes |
| **late** | Le dernier rapport d'état est arrivé il y a entre 2 minutes et 1 heure |
| **offline** | Aucun rapport d'état depuis plus d'une heure |
| **not seen** | Le capteur n'a jamais envoyé de rapport, par exemple un capteur qui vient d'être associé et n'est pas encore alimenté |

**Last SOH** indique il y a combien de temps le dernier rapport d'état est arrivé.

## Données

Avec tous les forfaits sauf Network, la colonne **Data** indique si les données sismiques du capteur parviennent à Grillo : **receiving**, **late** ou **none**.

Les rapports d'état et les données sismiques transitent séparément. Un capteur **online** avec Data à **none** est actif, mais ses données sismiques n'arrivent pas. Vérifiez son **Data server** dans **Current connection** sur sa page, et [contactez le support Grillo](/fr/support/contact) si ce n'est pas ce que vous attendez.

## Liste de contrôle après installation ou maintenance

1. Ouvrez **Sensors** et filtrez par station ou par Device ID.
2. Vérifiez qu'il est **online** et que **Data** indique **receiving**.
3. Ouvrez sa page et vérifiez que **Connectivity** montre qu'il a envoyé des rapports au cours des dernières 24 heures.
4. Dans **Current connection**, vérifiez la liaison et le signal, **Power** et **Clock**.
5. Dans **Station**, vérifiez la position. Une station **not placed** est ignorée par la détection des séismes.
6. Vérifiez la version du micrologiciel, et qu'elle n'est pas marquée **old**.

Pour prouver que les données sismiques arrivent aussi (tous les forfaits sauf Network), regardez la **Live waveform** sur la page du capteur et tapotez légèrement le boîtier. La trace doit réagir. Avec le forfait Structural, tapez assez fort pour dépasser le [seuil de déclenchement](/fr/dashboard/sensors/recording-mode) ; un nouveau déclenchement apparaît sur la page [Triggers](/fr/dashboard/triggers).

## Si un capteur est hors ligne ou en retard

1. Vérifiez que le Device ID est correct.
2. Vérifiez que le capteur est alimenté par son alimentation : 9–16 V CC pour Grillo Pulse, USB-C pour Grillo One.
3. Vérifiez la connexion selon sa variante : liaison Ethernet, Wi-Fi, ou service cellulaire et carte SIM.
4. Demandez à l'administrateur réseau du site si l'UDP sortant est autorisé. Les capteurs envoient vers Grillo sur les ports UDP 5683 et 5684.
5. Laissez quelques minutes au capteur pour démarrer et se connecter.
6. Consultez **Connectivity** sur sa page pour voir quand il a envoyé son dernier rapport, s'il a subi des coupures, et pourquoi il a redémarré.
7. Contactez le support avec le Device ID, l'heure du dernier rapport, le mode d'alimentation, le type de connexion et des captures d'écran.

## Si le signal est faible

**Connectivity** qualifie le signal médian de **good** (-85 dBm ou mieux), **fair** ou **poor** (en dessous de -100 dBm). Pour un signal faible, déplacez l'antenne ou le capteur, ou utilisez une antenne externe.

Suivez le guide de dépannage du matériel : [Grillo Pulse](/fr/hardware/grillo-pulse/troubleshooting) ou [Grillo One](/fr/hardware/grillo-one/setup#dépannage).
