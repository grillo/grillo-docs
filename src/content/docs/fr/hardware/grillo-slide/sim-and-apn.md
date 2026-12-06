---
title: Installer la carte SIM et configurer l'APN
---

La base envoie les mesures en LTE. Les kits sont livrés sans carte SIM : vous installez donc la vôtre et indiquez à la base l'APN à utiliser. Seule la base est concernée ; les rovers n'ont pas de carte SIM.

Faites-le avant de partir sur le site, à un endroit couvert par le réseau mobile. Un APN incorrect ne peut pas être corrigé à distance.

## Avant de commencer

- Une carte nano-SIM activée avec un forfait de données
- L'APN fourni par votre fournisseur de carte SIM. L'APN est le paramètre du réseau mobile que la base utilise pour accéder à Internet.
- Un téléphone Android avec Bluetooth et accès à Internet. Une version iPhone de Grillo Field arrive bientôt.
- L'application **Grillo Field**. Grillo vous envoie le lien d'installation avec vos identifiants.
- L'adresse e-mail et le mot de passe de votre compte Grillo

## Installer la carte SIM

1. Assurez-vous que la base est éteinte.
2. Retirez le capot de la base et insérez la carte nano-SIM dans le support SIM, en suivant la fiche d'installation fournie avec le kit.

Laissez le capot retiré pour les étapes suivantes. Vous aurez besoin du bouton **SETUP** : l'un des deux petits boutons de la carte électronique, juste sous le support de batterie. L'autre est **RESET**.

## Configurer l'APN avec Grillo Field

1. Ouvrez Grillo Field et connectez-vous avec l'adresse e-mail et le mot de passe de votre compte Grillo.
2. Mettez la base sous tension. Dans les 10 secondes, maintenez **SETUP** enfoncé pendant 2 secondes. La base garde le Bluetooth actif pendant 2 minutes.
3. Dans l'application, sélectionnez **Scan your Slide** et scannez le QR code de l'étiquette de la base. Si l'appareil photo n'est pas disponible, sélectionnez **Enter code manually** et saisissez l'identifiant `slide-…` imprimé sur l'étiquette.
4. Gardez le téléphone près de la base. L'application se connecte d'elle-même en Bluetooth ; il n'y a rien à appairer dans les paramètres Bluetooth de votre téléphone.
5. Ouvrez **Network setup** et saisissez l'APN.
6. Attendez que l'application affiche **APN saved on the base** suivi de l'APN que vous avez saisi.

Si les 2 minutes s'écoulent, éteignez puis rallumez la base et maintenez à nouveau **SETUP** enfoncé.

## Vérifier la connexion

La base utilise le nouvel APN lors de son prochain envoi. Laissez-la sous tension pendant un cycle et vérifiez qu'un nouveau rapport apparaît sur le [la page Sensors](/fr/dashboard/landslide/sensors) de Grillo Cloud.

Remettez le capot une fois terminé, en vérifiant que le joint est bien en place et qu'aucun câble n'est coincé.

## Modifier l'APN ultérieurement

Répétez les étapes ci-dessus. Si vous laissez le champ APN vide, la base conserve l'APN qu'elle a déjà.
