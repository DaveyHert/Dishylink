---
title: "Application Starlink pour Mac : toutes les façons de gérer votre antenne depuis macOS"
description: "Dishylink est une application Starlink gratuite et native pour Mac, qui affiche vos débits en direct dans la barre des menus. Voici ce qu'elle fait et comment elle se compare aux autres options sur macOS."
publishDate: 2026-11-10T07:00:00Z
cover: ../../../assets/blog/starlink-app-for-mac.jpg
coverAlt: "Les débits en direct de Dishylink dans la barre des menus de macOS et ses alertes dans le Centre de notifications, à côté des mots « Starlink desktop app for Mac »."
tags: [macOS]
sourceHash: "e15bf7c9b816"
---

Il existe une application de bureau Starlink pour Mac. Elle s'appelle Dishylink, et elle est gratuite. Elle affiche vos débits Starlink en direct dans la barre des menus, envoie des alertes au Centre de notifications et conserve un historique de votre connexion.

SpaceX ne propose pas d'application Mac native. L'application Starlink officielle est conçue pour les téléphones et les tablettes. Ce guide explique comment utiliser Dishylink sur un Mac et présente les autres façons de gérer Starlink depuis macOS.

Dishylink est notre application. Les informations sur les pages de Starlink et sur la fiche de l'App Store ont été vérifiées en novembre 2026.

## En bref

- Dishylink est une application de bureau Starlink gratuite pour macOS 12 et versions ultérieures. Elle fonctionne sur les Mac Apple silicon comme sur les Mac Intel.
- L'application Starlink officielle pour iPad peut être installée sur les Mac Apple silicon équipés de macOS 26 ou version ultérieure.
- Votre antenne dispose d'une page d'état basique à l'adresse `192.168.100.1`.
- La facturation, les changements de forfait et l'assistance se gèrent sur starlink.com.

## 5 façons de gérer Starlink sur un Mac

| Méthode                            | Compatibilité                                          | Idéal pour                                |
| :--------------------------------- | :----------------------------------------------------- | :---------------------------------------- |
| 1. Dishylink                       | macOS 12 ou version ultérieure, Apple silicon et Intel | Surveillance, historique et contrôle      |
| 2. L'application iPad officielle   | Mac Apple silicon sous macOS 26 ou version ultérieure  | Installation et réglages de l'application |
| 3. La page d'état de l'antenne     | N'importe quel navigateur                              | Vérifier que l'antenne est en ligne       |
| 4. Votre compte Starlink           | N'importe quel navigateur                              | Facturation, forfait et assistance        |
| 5. Les outils en ligne de commande | Terminal                                               | Créer vos propres tableaux de bord        |

## 1. Dishylink (recommandé)

[Dishylink](/fr/) est une application gratuite et open source pour macOS. Elle se connecte directement à votre antenne et à votre routeur via votre réseau domestique. Elle ne nécessite aucun compte, et les données qu'elle enregistre restent sur votre Mac.

### Le débit en direct dans la barre des menus

Dishylink peut afficher vos débits de téléchargement et d'envoi en direct dans la barre des menus de macOS, à côté de l'horloge. Cliquez sur l'icône Dishylink dans la barre des menus et choisissez Afficher le débit dans la barre des menus. L'affichage continue de se mettre à jour lorsque la fenêtre de l'application est fermée.

![Les débits de téléchargement et d'envoi en direct de Dishylink dans la barre des menus de macOS, au-dessus de ses alertes dans le Centre de notifications.](../../../assets/shots/os-notifications-dark.png)

### Fonctionnalités Mac

- Des alertes dans le Centre de notifications lorsque l'antenne ou le routeur ne répond plus, surchauffe ou est affecté par la météo
- L'enregistrement continue en arrière-plan après la fermeture de la fenêtre
- Peut se lancer à l'ouverture de session
- Des versions distinctes pour Apple silicon et Intel

### Ce qu'affiche Dishylink

- Le débit, la latence, la consommation, les pings réussis et l'obstruction du ciel, en direct et par jour, semaine ou mois
- La latence Starlink et la latence du routeur sur le même graphique
- Chaque appareil de votre réseau, avec sa bande Wi-Fi, la puissance de son signal et son utilisation des données
- Votre carte des obstructions et une vue 3D en direct des satellites au-dessus de vous

![Le panneau Utilisation des données de Dishylink, avec les totaux de téléchargement et d'envoi et l'utilisation par appareil.](../../../assets/shots/data-usage-dark.png)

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

### Comment installer Dishylink sur un Mac

1. [Téléchargez Dishylink pour Mac](/fr/#get). Choisissez `arm64` pour Apple silicon (M1 et ultérieurs) ou `x64` pour Intel.
2. Ouvrez le fichier téléchargé et placez Dishylink dans votre dossier Applications.
3. Ouvrez Dishylink. macOS le bloquera la première fois, car la version Mac n'est pas encore signée avec un identifiant Apple Developer ID.
4. Fermez l'avertissement, puis allez dans Réglages Système › Confidentialité et sécurité.
5. Faites défiler jusqu'à la section Sécurité et cliquez sur Ouvrir quand même à côté du message concernant Dishylink.

Vous n'avez besoin d'autoriser l'application qu'une seule fois.

### Limites

- La première installation d'un nouveau kit Starlink nécessite toujours l'application Starlink officielle.
- Certaines commandes, dont la mise en pause des appareils et les règles réseau, nécessitent de vous connecter à votre compte Starlink. La surveillance fonctionne sans compte.

## 2. L'application Starlink officielle pour iPad

L'App Store propose l'application Starlink officielle pour Mac ainsi que pour iPhone et iPad. Il s'agit de la version iPad de l'application. Apple l'indique comme « Conçu pour iPad. Non vérifié pour macOS. »

### Configuration requise

- Un Mac doté d'une puce M1 ou ultérieure
- macOS 26 ou version ultérieure

Les Mac Intel ne peuvent pas l'exécuter.

### À quoi s'attendre

- Vous vous connectez avec votre compte Starlink et retrouvez la même application que sur un iPad, installation comprise.
- L'application est conçue pour le tactile et s'ouvre dans une fenêtre au format iPad.
- Elle n'ajoute rien à la barre des menus.

## 3. La page d'état de l'antenne (192.168.100.1)

Les antennes Starlink proposaient autrefois un portail web complet à cette adresse. Starlink l'a abandonné en 2024. Il n'en reste qu'une petite page de diagnostic.

### Comment l'ouvrir

1. Connectez votre Mac à votre réseau Starlink.
2. Ouvrez Safari ou un autre navigateur.
3. Allez sur `http://192.168.100.1`.

### Ce qu'affiche la page

Sur une antenne équipée du logiciel d'octobre 2026, la page indique si l'antenne est en ligne, son temps de fonctionnement, son alignement, sa carte des obstructions et sa version logicielle. Elle comporte aussi un bouton Reboot et un message recommandant l'application Starlink.

La page n'affiche ni le débit, ni la latence, ni l'utilisation des données, ni l'historique.

## 4. Votre compte Starlink (starlink.com)

Connectez-vous sur starlink.com pour gérer votre forfait, votre facturation et vos moyens de paiement, vos commandes et l'assistance. Les pages du compte n'affichent aucune information en direct sur votre antenne ou votre réseau.

## 5. Les outils en ligne de commande

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) est un ensemble de scripts Python open source qui lisent les données locales de l'antenne depuis le Terminal. Les scripts peuvent produire du texte ou du CSV, ou envoyer les données vers InfluxDB, SQLite, MQTT ou Prometheus.

Ces outils n'ont pas d'interface graphique. Vous créez les graphiques vous-même, généralement avec Grafana.

## Quelle option choisir ?

- Pour la surveillance et le contrôle au quotidien sur un Mac, utilisez Dishylink.
- Pour l'installation, ou pour un réglage qui n'existe que dans l'application officielle, utilisez l'application iPad officielle si votre Mac la prend en charge. Sinon, utilisez l'application sur votre téléphone.
- Pour vérifier que l'antenne est en ligne, ouvrez `192.168.100.1`.
- Pour la facturation, les changements de forfait et l'assistance, utilisez starlink.com.

## Questions fréquentes

### Existe-t-il une application de bureau Starlink pour Mac ?

Oui. Dishylink est une application de bureau gratuite pour macOS 12 et versions ultérieures, sur les Mac Apple silicon comme sur les Mac Intel. L'application officielle de SpaceX est une application iPad qui peut aussi être installée sur les Mac Apple silicon équipés de macOS 26 ou version ultérieure.

### Starlink fonctionne-t-il sur un Mac sans application ?

Oui. Un Mac se connecte à Starlink en Wi-Fi ou en Ethernet comme à n'importe quel autre réseau. Une application n'est nécessaire que pour surveiller la connexion ou modifier les réglages.

### Pourquoi macOS indique-t-il que Dishylink ne peut pas être ouvert ?

La version Mac n'est pas encore signée avec un identifiant Apple Developer ID. Ouvrez l'application une première fois, puis autorisez-la dans Réglages Système › Confidentialité et sécurité. Toutes les étapes figurent dans la section d'installation ci-dessus.

### Dishylink me piste-t-il ?

Non. Dishylink ne comporte ni télémétrie, ni outil d'analyse, ni pistage. Il lit les données de votre antenne et de votre routeur sur votre propre réseau, et les données qu'il enregistre restent sur votre Mac. Le code est disponible sur [GitHub](https://github.com/DaveyHert/dishylink).
