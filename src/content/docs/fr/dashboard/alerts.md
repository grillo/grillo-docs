---
title: Alertes de déclenchement
---

Avec le forfait Structural, Grillo Cloud peut prévenir votre équipe lorsqu'un [déclenchement](/fr/dashboard/triggers) atteint un niveau d'alerte : par e-mail, par SMS, et vers vos propres systèmes ou canaux de discussion via des webhooks. Le niveau est mesuré en accélération maximale horizontale du sol (PGA), en mg.

![Project settings, Trigger alerts : alertes activées, niveau d'alerte, destinataires e-mail et un webhook](/img/screenshots/cloud/trigger-alerts-settings.png)

Le niveau d'alerte est distinct du [seuil de déclenchement](/fr/dashboard/sensors/recording-mode). Le seuil décide quand un capteur enregistre ; le niveau d'alerte décide lesquels de ces enregistrements méritent une alerte. Par exemple, avec un seuil de 5 mg et un niveau d'alerte de 50 mg, Grillo enregistre toute perturbation supérieure à 5 mg et ne vous alerte que lorsque la secousse atteint 50 mg.

## Configurer les alertes

Ouvrez **Project settings → Trigger alerts**. Les propriétaires et les administrateurs du projet peuvent le modifier.

1. Réglez **Alerts** sur **On**.
2. Saisissez l'**Alert level (mg)**, entre 1 et 2000 mg. 1000 mg équivaut à 1 g.
3. Pour donner à certains capteurs leur propre niveau, ouvrez **Sensor alert levels** et saisissez un niveau à côté de chacun. Laissez un capteur vide pour qu'il utilise le niveau du projet.
4. Réglez **Email alerts** sur **On** et choisissez les **Recipients** : choisissez des membres dans la liste et sélectionnez **Add**, ou saisissez n'importe quelle adresse et sélectionnez **Add address**. Jusqu'à 25 destinataires ; ils n'ont pas besoin d'un compte Grillo Cloud. Si personne n'est choisi, les propriétaires et administrateurs du projet les reçoivent.
5. Sélectionnez **Save**.

Ajoutez ensuite des [webhooks](#webhooks) et des [numéros SMS](#sms) si vous le souhaitez, et sélectionnez **Send test alert** pour vérifier que tout arrive.

Pour arrêter les alertes, réglez **Alerts** sur **Off** et enregistrez. Le niveau et les destinataires sont conservés pour le moment où vous les réactiverez.

## Ce qui est envoyé

1. **Alerte.** Envoyée dès que la PGA horizontale d'un déclenchement atteint le niveau d'alerte. Elle indique le capteur, le pic atteint jusque-là et un lien vers le déclenchement dans Grillo Cloud.
2. **Résumé.** Envoyé à la fin du déclenchement, avec ses valeurs finales et le nombre d'alertes retenues depuis l'alerte. Les résumés partent par e-mail et webhook, pas par SMS.

Seules les secousses des 10 dernières minutes déclenchent une alerte. Les déclenchements anciens, importés ou rejoués n'en déclenchent jamais.

## Limites

Pour éviter qu'un capteur très actif ne submerge quiconque :

- **Par capteur :** au plus une alerte toutes les 10 minutes. Les alertes retenues pendant ce délai sont comptées dans le résumé suivant.
- **Tempête de déclenchements :** un capteur qui se déclenche plus de 15 fois en une heure envoie un seul avis de tempête avec un seuil suggéré, puis plus aucune alerte jusqu'à ce qu'il soit resté calme pendant 6 heures.
- **Par projet :** au plus 20 alertes par jour. Au-delà, un seul récapitulatif.

Si un capteur reste en tempête, relevez son [seuil](/fr/dashboard/sensors/recording-mode#choisir-un-seuil).

## Webhooks

Un webhook envoie chaque alerte vers une URL : votre propre système, un canal Slack ou un canal Microsoft Teams. Un projet peut en avoir jusqu'à 5.

1. Sous **Webhooks**, sélectionnez **Add webhook…**.
2. Choisissez le format :
   - **Grillo JSON** : un `POST` JSON signé pour vos propres systèmes.
   - **Slack** : un court message dans un canal, via un webhook entrant Slack (application Slack → Incoming Webhooks).
   - **Microsoft Teams** : une carte dans un canal, via un webhook Teams Workflows (« When a Teams webhook request is received »).
3. Collez la **Webhook URL**. Elle doit commencer par `https://`.
4. Sélectionnez **Add webhook**. Pour un webhook Grillo JSON, Grillo affiche son secret une seule fois : sélectionnez **Copy** et conservez-le en lieu sûr, puis **Done**. Ensuite, seuls ses quatre derniers caractères sont affichés.

Une URL Slack ou Teams est en elle-même un secret : une fois ajoutée, Grillo n'en affiche qu'un aperçu.

Utilisez **Test send** à côté d'un webhook pour lui envoyer une charge utile de test ; la réponse affiche le statut HTTP. **Remove** le supprime.

### Vérifier la signature

Chaque requête Grillo JSON comporte un en-tête `Grillo-Signature` :

```text
Grillo-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<body>">
```

Pour la vérifier, calculez un HMAC-SHA256 sur `t`, un point et le corps brut de la requête, avec le secret du webhook comme clé, et comparez-le à `v1`. Refusez une requête dont le `t` s'écarte de plus de 5 minutes.

Chaque requête comporte aussi un identifiant `Grillo-Delivery`. Une livraison échouée est retentée pendant 30 minutes avec le même identifiant, afin que votre système puisse ignorer une répétition déjà reçue.

## SMS

Grillo peut envoyer chaque alerte par SMS, avec un lien, aux numéros de téléphone que vous ajoutez. Un numéro ne reçoit d'alertes qu'une fois que son titulaire l'a confirmé.

1. Sous **SMS**, réglez **SMS alerts** sur **On**.
2. Choisissez le pays, saisissez le numéro et, si vous le souhaitez, une étiquette telle que **Duty phone** ou le membre à qui il appartient.
3. Sélectionnez **Add and send code**. Grillo envoie au numéro un code à 6 chiffres, valable 10 minutes.
4. Demandez au titulaire du numéro de lire le code, saisissez-le et sélectionnez **Verify**. Le numéro affiche **Verified**.

Utilisez **Send code again** si le code n'arrive pas, **Test SMS** pour envoyer un test et **Remove** pour supprimer un numéro. N'importe qui peut répondre STOP pour ne plus recevoir de SMS ; le numéro affiche alors **Opted out** jusqu'à ce qu'il envoie START.

**This month** indique combien de SMS et de segments le projet a envoyés par rapport à sa limite mensuelle. Les propriétaires et administrateurs peuvent modifier la limite ; elle est partagée entre les alertes de déclenchement et les alertes sismiques. Une fois atteinte, les SMS suivants attendent le mois suivant.

## Envoyer une alerte de test

**Send test alert** envoie une alerte fictive, marquée comme test, à chaque webhook, à chaque destinataire e-mail (si l'e-mail est activé) et à chaque numéro vérifié (si les SMS sont activés). Ses livraisons apparaissent dans le journal des alertes.

## Journal des alertes

L'**Alert log**, en bas de **Project settings → Trigger alerts**, liste chaque décision, de la plus récente à la plus ancienne : alertes, résumés, avis de tempête, récapitulatifs et tests, chacun **sent** ou **held** avec la raison, le capteur, son pic par rapport au niveau, et chaque livraison avec son statut. Sélectionnez **Older** pour en voir davantage.

La [page Triggers](/fr/dashboard/triggers) indique aussi si l'alerte de chaque événement de secousse a été **sent** ou **held** :

| Retenue parce que | Signification |
|---|---|
| within 10 min of this sensor's last alert | La limite par capteur s'est appliquée |
| the sensor is in a trigger storm | Le capteur s'est déclenché plus de 15 fois en une heure |
| the project reached its daily alert limit | Le projet a eu 20 alertes aujourd'hui |

## Dans le tableau de bord

Chaque membre peut aussi être prévenu des alertes de déclenchement dans Grillo Cloud même, sur la cloche de la barre de menu. Ouvrez **Paramètres → Notifications** ; ce sont vos propres choix, désactivés tant que vous ne les activez pas :

- **Alertes de déclenchement** : chaque alerte, résumé, avis de tempête et récapitulatif envoyé pour le projet. Rien n'arrive tant que les alertes de déclenchement du projet sont désactivées.
- **Problèmes de capteurs** : un capteur hors ligne depuis une heure, et son retour. Les coupures plus courtes et les redémarrages ne sont pas signalés. Seulement pour les rôles qui voient les capteurs du projet.

Sous **Ce navigateur**, activez **Notifications sur le bureau** pour qu'elles s'affichent lorsque Grillo Cloud est ouvert dans un onglet et que vous regardez autre chose. Chaque navigateur s'active séparément.

## Si une alerte n'est pas arrivée

1. Vérifiez l'alerte du déclenchement sur la [page Triggers](/fr/dashboard/triggers), ainsi que l'**Alert log**.
2. Vérifiez que la PGA horizontale du déclenchement a atteint le niveau d'alerte, en utilisant le niveau propre au capteur s'il en a un.
3. Pour l'e-mail, vérifiez les dossiers de spam ou de courrier indésirable, et demandez à votre administrateur de messagerie si les e-mails de Grillo sont bloqués.
4. Utilisez **Send test alert**, ou **Test send** sur un webhook, pour vérifier la livraison.

:::caution[Pas un système de sécurité]
Les alertes peuvent être retardées par les fournisseurs de messagerie, les réseaux mobiles et le système destinataire. Ne vous fiez pas uniquement à elles pour des décisions touchant à la sécurité des personnes.
:::
