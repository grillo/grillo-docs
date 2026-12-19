---
title: Réponse instrumentale du Grillo Pulse
description: La réponse instrumentale de la voie géophone du Grillo Pulse, en StationXML, avec sa sensibilité et la façon de l'utiliser.
sidebar:
  label: Réponse instrumentale
---

La voie géophone du Grillo Pulse, `EHZ`, enregistre en counts. Pour convertir les counts en vitesse du sol en m/s, retirez la réponse instrumentale.

[Télécharger la réponse en StationXML](/downloads/grillo-pulse-v5-ehz-response.xml) (`grillo-pulse-v5-ehz-response.xml`). Elle s'applique au Grillo Pulse actuel (v5) à 100 échantillons par seconde.

:::note
Grillo Cloud applique cette réponse sur le serveur : les vitesses et magnitudes affichées dans Grillo Cloud en tiennent déjà compte. Le fichier ne sert que si vous traitez vous-même les counts bruts.
:::

## Chaîne de mesure

| Étage | Valeurs |
|---|---|
| Géophone | 4,5 Hz vertical, amortissement 0,6. 28,8 V/(m/s) en circuit ouvert, 27,9 V/(m/s) chargé par l'entrée. |
| Numériseur | Convertisseur delta-sigma 32 bits, 3,44 × 10⁹ counts/V. |
| Filtres numériques | Le filtre sinc du convertisseur, puis une moyenne sur 4 échantillons dans le firmware, pour 100 échantillons par seconde. |

## Sensibilité

La sensibilité de la chaîne analogique dans la bande plate est de 9,6 × 10¹⁰ counts par m/s : 27,9 V/(m/s) × 3,44 × 10⁹ counts/V. C'est la valeur de la [fiche technique du Grillo Pulse](https://grillo.io/assets/datasheets/grillo-pulse-datasheet.pdf).

Le tableau ci-dessous donne la réponse complète, filtres numériques compris. Les filtres retirent environ 2 % à 10 Hz et 8 % à 20 Hz : 9,6 × 10¹⁰ devient donc 9,2 × 10¹⁰ à 10 Hz.

| Fréquence | Counts par m/s |
|---|---|
| 1 Hz | 4,95 × 10⁹ |
| 2 Hz | 1,92 × 10¹⁰ |
| 5 Hz | 7,45 × 10¹⁰ (fréquence de référence du StationXML) |
| 10 Hz | 9,20 × 10¹⁰ |
| 20 Hz | 8,85 × 10¹⁰ |
| 40 Hz | 6,91 × 10¹⁰ |

De 5 à 40 Hz, la réponse reste à moins de 3 dB de son maximum. En dessous de la fréquence propre du géophone, 4,5 Hz, elle décroît de 40 dB par décade.

## Utiliser la réponse

Avec [ObsPy](https://docs.obspy.org/) :

```python
from obspy import read, read_inventory

st = read("pulse-data.mseed").select(channel="EHZ")
inv = read_inventory("grillo-pulse-v5-ehz-response.xml")

# Le fichier utilise des codes génériques (XX.PULSE.00.EHZ). Donnez-lui ceux de votre station.
network = inv[0]
station = network[0]
channel = station[0]
for tr in st:
    network.code = tr.stats.network
    station.code = tr.stats.station
    channel.location_code = tr.stats.location
    station.start_date = channel.start_date = None
    tr.remove_response(inventory=inv, output="VEL", pre_filt=(0.3, 0.5, 40, 45))
```

- Utilisez un pré-filtre qui commence vers 0,5 Hz. En dessous, le signal du géophone est trop faible pour être restitué sans amplifier le bruit.
- Les valeurs sont nominales, tirées des spécifications du géophone et du convertisseur. Comptez jusqu'à ±5 % d'écart d'un appareil à l'autre.
