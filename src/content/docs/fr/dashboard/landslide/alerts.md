---
title: Alertes glissement de terrain
sidebar:
  label: Alertes
---

Grillo Cloud ouvre une alerte lorsqu'un rover se déplace plus vite que votre seuil ou qu'un appareil cesse de transmettre correctement, et envoie un e-mail aux destinataires du réseau à l'ouverture et à la fermeture de l'alerte.

:::caution[Une aide à la surveillance]
Les alertes de mouvement sont une aide à la surveillance. Elles ne constituent pas un système d'alerte pour la sécurité des personnes.
:::

![La page Alerts : deux alertes ouvertes, l'historique des 30 derniers jours et le début des réglages d'alerte (données de démonstration)](/img/screenshots/cloud/landslide-alerts.png)

Les alertes se règlent par réseau. Utilisez le sélecteur **Network** pour voir celles d'un autre réseau.

## Alertes

| Alerte | S'ouvre quand (par défaut) | Se ferme quand |
|---|---|---|
| **Base silent** | Aucun envoi de la base pendant 2 créneaux de 6 heures | Un envoi arrive |
| **Rover missing** | Un rover manque dans 3 envois consécutifs. Pas levée tant que la base est silencieuse. | Le rover transmet de nouveau |
| **No fix** | Un rover transmet sans position RTK précise dans 4 envois consécutifs | Sa prochaine mesure précise |
| **Low battery** | Tension au repos sous 3 500 mV dans 2 mesures consécutives | Une mesure 50 mV au-dessus du seuil |
| **Movement** | La vitesse du rover sur 7 jours dépasse 1,0 mm/jour, ou il fait un saut de plus de 10 mm que la mesure suivante confirme | Aucun saut en 7 jours et une vitesse sous 80 % du seuil |

- Le mouvement ne compte que les mesures depuis la dernière référence du rover. Une [réinitialisation de la référence](/fr/dashboard/landslide/sensors#réinitialiser-la-référence-dun-rover) le fait repartir.
- Une mesure isolée qui saute puis revient à la mesure suivante est une valeur aberrante, pas un saut.
- La tension de la batterie est la mesure de l'appareil lui-même, non étalonnée : une tendance, pas une valeur exacte.

## Open alerts

Chaque alerte ouverte indique l'appareil (sélectionnez-le pour ouvrir sa page), l'alerte, son heure d'ouverture et sa dernière valeur, par exemple **2.34 mm/day over 7 days** ou **no fix in 3 uploads**. Une base silencieuse apparaît en premier, puis le mouvement.

## History

Toutes les alertes ouvertes, de la plus récente à la plus ancienne. Filtrez par alerte, par appareil, par **All**, **Open** ou **Closed**, et par **7 d**, **30 d** ou **90 d**. **Load more** affiche les plus anciennes.

Une alerte fermée indique quand elle s'est fermée, ou pourquoi elle a pris fin sans se fermer :

| État | Signification |
|---|---|
| **Cleared** | La condition a cessé. Un e-mail a été envoyé. |
| **Ended: alerting switched off** | Quelqu'un a désactivé les alertes |
| **Ended: device retired** | L'appareil a été retiré du service |
| **Ended: no recent readings** | Trop peu de mesures récentes pour mesurer le mouvement. Une alerte **Rover missing** ou **No fix** en donne la raison. |
| **Ended: baseline reset** | La référence du rover a été réinitialisée après l'ouverture de l'alerte |

Seules l'ouverture et la fermeture envoient un e-mail. Une alerte qui prend fin n'en envoie aucun.

## Alert settings

### Activation

Les alertes sont désactivées sur un nouveau réseau. Tant qu'elles le sont, rien n'est vérifié et personne ne reçoit d'e-mail.

Pour les activer, un propriétaire ou un administrateur sélectionne **Switch on** et confirme. Rien n'est levé avant l'arrivée de l'envoi suivant. La vitesse sur 7 jours compte les mesures antérieures à l'activation : un rover qui se déplace déjà plus vite que le seuil déclenche une alerte dès son premier envoi après l'activation.

**Switch off** ferme les alertes ouvertes sans e-mail.

### Seuils

Les propriétaires et les administrateurs peuvent modifier chaque seuil. La page affiche sa valeur par défaut à côté.

| Seuil | Par défaut | Plage |
|---|---|---|
| **Base silent after** | 2 créneaux de 6 h | 1 à 8 |
| **Rover missing after** | 3 envois consécutifs | 1 à 8 |
| **No fix after** | 4 envois consécutifs | 1 à 8 |
| **Low battery under** | 3 500 mV au repos | 2 500 à 4 500 |
| **Low battery in a row** | 2 mesures | 1 à 8 |
| **Movement faster than** | 1,0 mm/jour sur 7 jours | 0,1 à 1 000 |
| **Or a confirmed step over** | 10 mm | 1 à 10 000 |

Comme la tension de la batterie n'est pas étalonnée, réglez son seuil d'après la tendance que montre chaque appareil sur sa page.

### Destinataires

Les alertes sont envoyées par e-mail aux destinataires du réseau à leur ouverture et à leur fermeture. Les propriétaires et les administrateurs sélectionnent **Add recipient** et choisissent un membre du projet ou saisissent **Another email address**, puis confirment. **Remove** retire quelqu'un de la liste.

Si le réseau n'a aucun destinataire, les alertes s'ouvrent et se ferment toujours sur cette page, mais personne ne reçoit d'e-mail. Les autres rôles voient combien il y a de destinataires, pas qui ils sont.

## L'e-mail

Chaque e-mail dit ce qui s'est passé et ce qu'il faut faire, renvoie vers la page de l'appareil (pour une base silencieuse, la page Live du réseau) et nomme le projet. Les heures sont en UTC. Les e-mails sont en anglais.
