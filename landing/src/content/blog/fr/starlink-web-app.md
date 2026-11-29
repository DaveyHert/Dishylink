---
title: "Application web Starlink : comment utiliser Starlink depuis votre navigateur"
description: "Dishylink offre un tableau de bord Starlink complet dans Chrome, Edge ou Firefox. Voici comment l'installer, et ce que les pages web de Starlink permettent ou non."
publishDate: 2026-11-10T06:00:00Z
cover: ../../../assets/blog/starlink-web-app.jpg
coverAlt: "Le test de débit de Dishylink dans une fenêtre de navigateur, à côté des logos de Chrome, Edge et Firefox et des mots « Starlink in your browser »."
tags: [Browser]
sourceHash: "b3204652ae1f"
---

Vous pouvez utiliser un tableau de bord Starlink complet dans votre navigateur web. Dishylink est une extension de navigateur gratuite pour Chrome, Edge et Firefox qui affiche le débit, la latence, la carte des obstructions et les appareils connectés de votre Starlink.

Starlink dispose aussi de deux pages web : la page d'état intégrée à l'antenne, et votre compte sur starlink.com. Ce guide explique comment installer l'extension Dishylink et à quoi sert chacune des pages de Starlink.

Dishylink est notre application. Les informations sur les pages de Starlink ont été vérifiées en novembre 2026.

## En bref

- L'extension Dishylink vous offre un tableau de bord Starlink complet dans Chrome, Edge ou Firefox, avec la même surveillance, les mêmes commandes et les mêmes règles réseau que l'application de bureau.
- La page d'état de l'antenne, à l'adresse `192.168.100.1`, n'affiche que l'état de base.
- starlink.com sert à la facturation, aux changements de forfait et à l'assistance.
- Vous pouvez aussi faire tourner le tableau de bord Dishylink vous-même, depuis les sources avec `npm run dev` ou dans Docker.

## 4 façons d'utiliser Starlink dans un navigateur

| Méthode                                | De quoi s'agit-il                                   | Idéal pour                                  |
| :------------------------------------- | :-------------------------------------------------- | :------------------------------------------ |
| 1. L'extension de navigateur Dishylink | Un tableau de bord dans Chrome, Edge ou Firefox     | Surveillance et contrôle dans un navigateur |
| 2. La page d'état de l'antenne         | Une page servie par votre antenne à `192.168.100.1` | Vérifier que l'antenne est en ligne         |
| 3. Votre compte Starlink               | starlink.com                                        | Facturation, forfait et assistance          |
| 4. Un tableau de bord auto-hébergé     | Dishylink lancé depuis les sources ou dans Docker   | Faire tourner le tableau de bord vous-même  |

## 1. L'extension de navigateur Dishylink (recommandé)

[Dishylink](/fr/) est une application Starlink gratuite et open source. L'extension de navigateur est le même tableau de bord que l'application de bureau, ouvert depuis la barre d'outils de votre navigateur. Elle lit les données de votre antenne et de votre routeur directement via votre réseau domestique.

### Comment installer l'extension

1. Ouvrez la page de la boutique de votre navigateur :
   - [Chrome Web Store](https://chromewebstore.google.com/detail/dishylink/pljgamnkfokhbchiiommnblkjffffnna)
   - [Modules complémentaires Edge](https://microsoftedge.microsoft.com/addons/detail/pknccegejhlgmeiojalenedmkbcaimdo)
   - [Modules complémentaires Firefox](https://addons.mozilla.org/addon/dishylink/)
2. Ajoutez l'extension à votre navigateur.
3. Connectez votre ordinateur à votre réseau Starlink.
4. Cliquez sur l'icône Dishylink dans la barre d'outils.

Le tableau de bord s'ouvre dans sa propre fenêtre. Il peut aussi s'ouvrir dans un onglet de navigateur ordinaire.

### Ce qu'affiche l'extension

- Les débits de téléchargement et d'envoi, la latence, la consommation, les pings réussis et l'obstruction du ciel, mis à jour en direct
- L'historique enregistré de chacune de ces mesures
- Chaque appareil de votre réseau, avec sa bande Wi-Fi, la puissance de son signal et son utilisation des données
- Votre carte des obstructions et une vue en direct des satellites au-dessus de vous
- Un test de débit intégré
- Des alertes, avec des notifications du navigateur même lorsque le tableau de bord est fermé
- Le nombre d'alertes actives, sous forme de badge sur l'icône de la barre d'outils

![Le test de débit de Dishylink, avec le téléchargement, l'envoi et la latence mesurés vers Cloudflare.](../../../assets/shots/speedtest-dark.png)

### Ce que vous pouvez contrôler

- Fonte de la neige : automatique, toujours activée ou désactivée
- Horaire de veille : éteindre l'antenne pendant une partie de chaque journée
- Mises à jour logicielles : choisir la plage horaire des redémarrages de mise à jour, ou différer les mises à jour jusqu'à 3 jours
- Maintenance : redémarrer l'antenne, réinitialiser la carte des obstructions, replier ou déployer les kits motorisés, et réinitialisation d'usine
- Routeur : noms et bandes des réseaux Wi-Fi, DNS personnalisé, mode contournement, redémarrage et réinitialisation d'usine du routeur
- Appareils : mettre en pause et reprendre n'importe quel appareil de votre réseau

![Les paramètres Starlink de Dishylink : fonte de la neige, horaire de veille, mises à jour logicielles et actions de maintenance.](../../../assets/shots/settings-starlink-dark.png)

### Règles réseau

- Des limites de données pour un appareil ou un groupe d'appareils
- Des horaires qui n'autorisent un appareil en ligne que pendant certaines heures
- Des minuteurs qui donnent accès à un appareil pendant une durée définie

![L'onglet Règles de l'écran Réseau de Dishylink, avec une limite de données, un horaire et un minuteur.](../../../assets/shots/network-rules-dark.png)

Certaines commandes, dont la mise en pause des appareils et les règles réseau, nécessitent de vous connecter à votre compte Starlink. La surveillance fonctionne sans compte. L'extension vous demande aussi quel appareil de la liste est le vôtre, afin de ne jamais mettre en pause l'ordinateur sur lequel elle tourne.

### Limites

- L'extension n'enregistre l'historique que lorsque votre navigateur est ouvert. Les périodes pendant lesquelles il était fermé apparaissent comme des trous.
- Chrome doit être en version 144 ou ultérieure. Les versions antérieures ont un bug lié au réseau local qui empêche l'extension de collecter des données.

Pour un enregistrement continu, utilisez l'[application de bureau Dishylink](/fr/#get) ou un tableau de bord auto-hébergé, présenté plus bas.

## 2. La page d'état de l'antenne (192.168.100.1)

Les antennes Starlink proposaient autrefois un portail web complet à cette adresse. Starlink l'a abandonné en 2024. Il n'en reste qu'une petite page de diagnostic.

### Comment l'ouvrir

1. Connectez-vous à votre réseau Starlink.
2. Ouvrez un navigateur.
3. Allez sur `http://192.168.100.1`.

### Ce qu'affiche la page

Sur une antenne équipée du logiciel d'octobre 2026, la page affiche :

- Si l'antenne est en ligne
- Le temps de fonctionnement
- L'alignement
- La carte des obstructions
- La version logicielle
- Un bouton Reboot

La page affiche aussi un message recommandant l'application Starlink pour plus de fonctionnalités. Elle n'affiche ni le débit, ni la latence, ni l'utilisation des données, ni l'historique, ni les réglages Wi-Fi.

## 3. Votre compte Starlink (starlink.com)

Connectez-vous sur starlink.com pour gérer votre forfait, votre facturation et vos moyens de paiement, vos commandes et l'assistance. Les pages du compte n'affichent aucune information en direct sur votre antenne ou votre réseau domestique.

## 4. Un tableau de bord auto-hébergé

Dishylink est open source, vous pouvez donc faire tourner le tableau de bord vous-même et l'ouvrir dans n'importe quel navigateur. Il y a deux façons de procéder. Dans les deux cas, l'ordinateur doit être sur votre réseau Starlink.

### Le lancer depuis les sources

1. Installez Node.js 22.
2. Clonez le dépôt et installez ses dépendances :

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   npm install
   ```

3. Démarrez le tableau de bord :

   ```sh
   npm run dev
   ```

4. Ouvrez `http://localhost:5173` dans votre navigateur.

### Le lancer dans Docker

Docker regroupe le même tableau de bord et l'enregistreur d'historique dans un seul conteneur. C'est adapté à un ordinateur qui reste allumé, comme un Raspberry Pi, car il enregistre en continu et n'importe quel appareil de votre réseau peut ouvrir le tableau de bord.

Consultez notre [guide pour surveiller Starlink dans Docker](/fr/blog/starlink-monitoring-docker/) pour les étapes d'installation.

## Questions fréquentes

### Existe-t-il une application web Starlink ?

Oui. L'extension Dishylink offre un tableau de bord complet dans Chrome, Edge et Firefox. Les pages web de Starlink se limitent au site du compte sur starlink.com et à la page d'état basique intégrée à l'antenne.

### Peut-on installer Starlink depuis un navigateur ?

La première installation est conçue pour l'application Starlink sur un téléphone ou une tablette. Un navigateur sert à surveiller et à gérer une antenne déjà installée.

### Pourquoi 192.168.100.1 ne s'ouvre-t-il pas ?

La page ne fonctionne que depuis votre réseau Starlink. Vérifiez que vous n'êtes pas connecté à un autre réseau Wi-Fi ou à un point d'accès mobile, et désactivez tout VPN. Si vous utilisez votre propre routeur avec Starlink en mode contournement, ce routeur a peut-être besoin d'une route vers l'adresse de l'antenne.

### L'extension Dishylink me piste-t-elle ?

Non. L'extension ne comporte ni télémétrie, ni outil d'analyse, ni pistage. Elle lit les données de votre antenne et de votre routeur sur votre propre réseau, et les données qu'elle enregistre restent dans votre navigateur. Le code est disponible sur [GitHub](https://github.com/DaveyHert/dishylink).
