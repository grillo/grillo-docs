---
title: Alertes sismiques
---

Avec les [forfaits](/fr/dashboard/plans) Seismic et Enterprise, Grillo peut alerter votre équipe lorsqu'il détecte un séisme : par e-mail, par SMS, et vers vos propres systèmes ou canaux de discussion au moyen de webhooks.

Grillo décide si un séisme justifie une alerte, d'après ses vérifications automatiques de la détection. Votre projet choisit où vont ses alertes, et à partir de quelle magnitude.

<video controls preload="metadata" poster="/videos/dashboard/alerts.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/alerts.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/alerts.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/alerts.fr.vtt" srclang="fr" label="Français" default />
  <track kind="subtitles" src="/videos/dashboard/alerts.es.vtt" srclang="es" label="Español" />
</video>

*Alertes sismiques, 41 s, sur des données d'exemple : ce que Grillo a décidé pour chaque séisme, comment chaque alerte a été envoyée, et les réglages des alertes. Narration en anglais ; sous-titres en anglais, en français et en espagnol (CC dans le lecteur).*

## Configurer les alertes

Ouvrez **Project settings → Earthquake alerts**. Les propriétaires et les administrateurs du projet peuvent les modifier.

![Project settings, Earthquake alerts : alertes activées à partir de la magnitude 3,2, destinataires des e-mails, et un webhook Grillo JSON et un webhook Slack](/img/screenshots/cloud/earthquake-alerts-settings.png)

1. Réglez **Alerts** sur **On**.
2. Saisissez la **Minimum magnitude**, de 0 à 9,5. La valeur par défaut est 3.
3. Réglez **Email alerts** sur **On** et choisissez les **Recipients** : sélectionnez des membres dans la liste puis **Add**, ou saisissez n'importe quelle adresse puis sélectionnez **Add address**. Jusqu'à 25 destinataires ; ils n'ont pas besoin d'un compte Grillo Cloud. Si personne n'est choisi, ce sont les propriétaires et les administrateurs du projet qui les reçoivent.
4. Sélectionnez **Save**.

Ajoutez ensuite des webhooks et des numéros SMS si vous le souhaitez, puis sélectionnez **Send test alert** pour vérifier que tout arrive.

- Les **webhooks** fonctionnent comme pour les alertes de déclenchement : **Grillo JSON** (signé), **Slack** ou **Microsoft Teams**, jusqu'à 5, chacun avec **Test send**. Chaque alerte part vers chaque webhook dès qu'elle parvient à Grillo. Voir [Webhooks](/fr/dashboard/alerts#webhooks) et [Vérifier la signature](/fr/dashboard/alerts#vérifier-la-signature).
- Les **SMS** fonctionnent comme pour les alertes de déclenchement : ajoutez un numéro, son titulaire lit à voix haute le code à 6 chiffres que Grillo lui envoie par SMS, et vous sélectionnez **Verify**. Voir [SMS](/fr/dashboard/alerts#sms). La limite mensuelle de SMS est partagée entre les alertes sismiques et les alertes de déclenchement.

Les alertes sismiques ont leurs propres destinataires, webhooks et numéros, distincts de ceux des alertes de déclenchement.

## Quels séismes déclenchent une alerte

- **Enterprise :** chaque séisme pour lequel Grillo émet une alerte dans votre réseau.
- **Seismic :** les séismes pour lesquels Grillo émet une alerte et qu'un des capteurs de votre projet a détectés, ou qui se trouvent à moins de 150 km de l'un d'eux.

Dans les deux cas, seuls ceux dont la magnitude atteint votre minimum. Pour chaque séisme, vous pouvez recevoir :

1. **Alerte :** la première alerte, dès que Grillo l'envoie.
2. **Mise à jour :** lorsqu'une estimation ultérieure relève la magnitude. Elle indique aussi la magnitude précédente.
3. **Retrait :** si Grillo retire l'événement, par exemple parce qu'il s'est avéré ne pas être un séisme.

Un séisme sous votre minimum est **retenu** : rien n'est envoyé, mais il apparaît dans le journal des alertes. Si une estimation ultérieure l'amène à votre minimum, elle devient votre alerte.

Seules les alertes en direct sont envoyées : jamais une alerte en retard de plus de 2 minutes, ni pour un séisme survenu il y a plus de 10 minutes, et jamais pour des événements rejoués ou importés.

Chaque alerte indique la magnitude, le lieu, l'heure d'origine, la profondeur et un lien vers l'événement dans Grillo Cloud.

## Envoyer une alerte de test

**Send test alert** envoie un séisme fictif, marqué comme test, à chaque webhook, à chaque destinataire d'e-mail (si l'e-mail est activé) et à chaque numéro vérifié (si les SMS sont activés). Ses envois apparaissent dans le journal des alertes.

## Journal des alertes

L'**Alert log**, en bas de **Project settings → Earthquake alerts**, liste chaque décision pour le projet, de la plus récente à la plus ancienne : chaque **Alert**, **Update**, **Withdrawal** ou **Test**, **sent** (envoyée) ou **held** (retenue, sous la magnitude minimale du projet), avec le séisme, chaque envoi et son statut, et le délai entre la décision de Grillo et le départ de la première requête. Sélectionnez **Older** pour en voir davantage.

## La page Alerts

Ouvrez **Alerts** pour voir chaque décision d'alerte prise par Grillo pour les séismes de votre projet, de la plus récente à la plus ancienne. Elle se trouve dans la barre de menu avec les forfaits Seismic et Enterprise, et tous les membres du projet peuvent l'ouvrir.

![L'onglet Alerts : vignettes de synthèse, filtres, et chaque décision d'alerte avec ses envois, son délai et l'alerte propre au projet](/img/screenshots/cloud/alerts.png)

Les vignettes du haut comptent les alertes **sent** (envoyées), **withdrawn** (retirées) et **held (not alerted)** (retenues, sans alerte), les **failed deliveries** (envois échoués) et le **median alert time after origin** (délai médian de l'alerte après l'origine).

Choisissez ce qui s'affiche :

- **Sent & withdrawn** (par défaut), **Held** ou **All**
- La période : **24 h**, **7 d**, **30 d** (par défaut), **90 d** ou **1 y**

| Colonne | Signification |
|---|---|
| **Decided (UTC)** | Moment où Grillo a décidé |
| **Event** | Le séisme, avec un lien vers ses [détails](/fr/events/event-details) |
| **Mag** | Sa magnitude à ce moment-là |
| **Rev** | La révision de l'événement concernée par la décision |
| **Stations** | Le nombre de stations qui l'avaient détecté |
| **Decision** | **send**, **withdraw**, **hold** ou, avec **All**, **skip** (rien de nouveau à envoyer) |
| **Delivered or reason** | Le résultat de chacun des envois propres à Grillo, ou la raison pour laquelle l'alerte a été retenue |
| **Delay** | Secondes entre l'origine du séisme et la décision |
| **Your alert** | Ce que votre projet en a fait : alerte, mise à jour, retrait ou retenue sous votre minimum, et combien de ses envois sont partis |

Sélectionnez une ligne pour afficher son détail sous la liste : la cible, le statut, les tentatives et l'heure de chaque envoi, et les mêmes informations pour l'alerte propre à votre projet. Les lecteurs voient les statuts mais pas les cibles.

Sur la page [Events](/fr/events/event-catalog), un événement pour lequel une alerte a été envoyée porte la mention **alerted** ; sélectionnez-la pour ouvrir son alerte ici.

:::caution[Ce n'est pas un service d'alerte public]
Les alertes sismiques sont automatiques et peuvent être retardées par les fournisseurs de messagerie, les réseaux mobiles et le système destinataire. Près de l'épicentre, de fortes secousses peuvent arriver avant toute alerte. Elles ne remplacent pas les consignes des services d'urgence ni d'une autorité officielle d'alerte sismique. Voir [Alerte sismique précoce](/fr/concepts/earthquake-early-warning).
:::
