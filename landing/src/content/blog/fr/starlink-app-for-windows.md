---
title: "Application Starlink pour Windows : les meilleures façons de gérer votre antenne depuis un PC"
description: "Dishylink est une application de bureau Starlink gratuite pour Windows 10 et 11. Voici ce qu'elle fait et comment elle se compare aux autres façons de gérer Starlink depuis un PC."
publishDate: 2026-11-10T08:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "Le panneau de latence de Dishylink à côté des mots « Starlink desktop app for Windows »."
tags: [Windows]
sourceHash: "2bffb213397b"
---

Il existe une application de bureau Starlink pour Windows. Elle s'appelle Dishylink, et elle est gratuite. Elle fonctionne sous Windows 10 et Windows 11 et affiche sur votre PC le débit, la latence, les pannes, l'utilisation des données et les appareils connectés de votre Starlink.

SpaceX ne propose pas d'application Windows. L'application Starlink officielle n'est disponible que pour iPhone, iPad et Android. Ce guide explique comment utiliser Dishylink sous Windows et présente les autres façons de gérer Starlink depuis un ordinateur.

Dishylink est notre application. Les informations sur les pages de Starlink ont été vérifiées sur une antenne Starlink en novembre 2026.

## En bref

- L'application Starlink officielle n'est pas disponible pour Windows.
- Dishylink est une application de bureau Starlink gratuite pour Windows 10 et 11. Elle fonctionne via votre réseau local et ne nécessite pas de compte Starlink.
- Votre antenne dispose d'une page d'état basique à l'adresse `192.168.100.1`.
- La facturation, les changements de forfait et l'assistance se gèrent sur starlink.com.

## 5 façons de gérer Starlink sous Windows

| Méthode                                    | De quoi s'agit-il                                        | Idéal pour                                            |
| :----------------------------------------- | :------------------------------------------------------- | :---------------------------------------------------- |
| 1. Dishylink                               | Une application de bureau gratuite pour Windows 10 et 11 | Surveillance, historique et contrôle                  |
| 2. La page d'état de l'antenne             | Une page servie par votre antenne à `192.168.100.1`      | Vérifier que l'antenne est en ligne                   |
| 3. Votre compte Starlink                   | starlink.com dans n'importe quel navigateur              | Facturation, forfait et assistance                    |
| 4. L'application Android dans un émulateur | L'application mobile dans une fenêtre                    | Un réglage que seule l'application officielle propose |
| 5. Les outils en ligne de commande         | Des scripts open source                                  | Créer vos propres tableaux de bord                    |

## 1. Dishylink (recommandé)

[Dishylink](/fr/) est une application de bureau gratuite et open source pour Windows. Elle se connecte directement à votre antenne et à votre routeur via votre réseau domestique. Elle ne nécessite aucun compte, et les données qu'elle enregistre restent sur votre PC.

Une antenne Starlink ne conserve que les dernières minutes de son propre historique. Dishylink enregistre en continu, ce qui vous permet de consulter votre connexion par jour, semaine ou mois.

### Ce qu'affiche Dishylink

- Les débits de téléchargement et d'envoi, la latence, la consommation, les pings réussis et l'obstruction du ciel, mis à jour en direct
- L'historique enregistré de chacune de ces mesures, par jour, semaine et mois
- La latence Starlink et la latence du routeur sur le même graphique, pour voir d'où vient un retard
- Chaque appareil de votre réseau, avec sa bande Wi-Fi, la puissance de son signal et son utilisation des données sur le mois de facturation
- Des alertes lorsque l'antenne ou le routeur ne répond plus, surchauffe ou est affecté par la météo
- Votre carte des obstructions et une vue en direct des satellites au-dessus de vous

![Le panneau de latence de Dishylink, qui compare la latence Starlink et celle du routeur sur quinze minutes.](../../../assets/shots/latency-dark.png)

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

### Fonctionnalités Windows

- Des notifications Windows pour les alertes, même lorsque la fenêtre de l'application est fermée
- Les débits de téléchargement et d'envoi en direct dans un petit affichage qui reste au premier plan. Activez-le avec Afficher le débit dans la barre des tâches, dans le menu de l'icône de la zone de notification.
- Fonctionne dans la zone de notification et continue d'enregistrer après la fermeture de la fenêtre
- Peut se lancer au démarrage de Windows
- Se met à jour automatiquement

### Comment installer Dishylink sous Windows

1. [Téléchargez Dishylink pour Windows](/fr/#get). Choisissez le programme d'installation Universal, sauf si vous avez besoin de la version x64 ou ARM64.
2. Lancez le programme d'installation.
3. Connectez votre PC à votre réseau Starlink.
4. Ouvrez Dishylink.

### Limites

- La première installation d'un nouveau kit Starlink nécessite toujours l'application Starlink officielle.
- Certaines commandes, dont la mise en pause des appareils et les règles réseau, nécessitent de vous connecter à votre compte Starlink. La surveillance fonctionne sans compte.

## 2. La page d'état de l'antenne (192.168.100.1)

Les antennes Starlink proposaient autrefois un portail web complet à cette adresse. Starlink l'a abandonné en 2024. Il n'en reste qu'une petite page de diagnostic.

### Comment l'ouvrir

1. Connectez votre PC à votre réseau Starlink.
2. Ouvrez un navigateur.
3. Allez sur `http://192.168.100.1`.

### Ce qu'affiche la page

Sur une antenne équipée du logiciel d'octobre 2026, la page affiche :

- Si l'antenne est en ligne
- Le temps de fonctionnement
- L'alignement (rotation et inclinaison)
- La carte des obstructions
- La version logicielle
- Un bouton Reboot

La page affiche aussi un message recommandant l'application Starlink pour plus de fonctionnalités.

### Ce que la page n'affiche pas

- Le débit ou la latence
- L'utilisation des données
- L'historique
- Les réglages Wi-Fi

Si vous utilisez votre propre routeur avec Starlink en mode contournement, vous devrez peut-être ajouter une route vers `192.168.100.1` sur ce routeur pour que la page s'ouvre.

## 3. Votre compte Starlink (starlink.com)

Vous pouvez vous connecter à votre compte Starlink sur starlink.com depuis n'importe quel navigateur sous Windows. Les pages du compte couvrent votre forfait, votre facturation et vos moyens de paiement, vos commandes et l'assistance.

Les pages du compte n'affichent aucune information en direct sur votre antenne ou votre réseau domestique.

## 4. L'application Android dans un émulateur

Les émulateurs Android comme BlueStacks permettent d'exécuter des applications Android sous Windows. Certaines personnes utilisent un émulateur pour faire tourner l'application Starlink officielle sur un PC. Nous n'avons pas testé cette méthode.

### Points à prendre en compte

- L'application conserve sa mise en page de téléphone dans une fenêtre.
- L'émulateur doit être configuré pour que l'application puisse joindre votre antenne sur le réseau local.
- Un émulateur est un gros programme à installer pour une seule application.

SpaceX ne publie pas de programme d'installation Starlink pour Windows. Méfiez-vous des sites qui en proposent un.

## 5. Les outils en ligne de commande

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) est un ensemble de scripts Python open source qui lisent les données locales de l'antenne. Les scripts peuvent produire du texte ou du CSV, ou envoyer les données vers InfluxDB, SQLite, MQTT ou Prometheus.

Ces outils n'ont pas d'interface graphique. Vous créez les graphiques vous-même, généralement avec Grafana. Cette option convient aux personnes qui gèrent déjà leur propre système de surveillance.

## Quelle option choisir ?

- Pour la surveillance et le contrôle au quotidien sur un PC, utilisez Dishylink.
- Pour vérifier que l'antenne est en ligne, ouvrez `192.168.100.1`.
- Pour la facturation, les changements de forfait et l'assistance, utilisez starlink.com.
- Pour un réglage qui n'existe que dans l'application officielle, utilisez l'application Starlink sur un téléphone ou une tablette.

## Questions fréquentes

### Existe-t-il une application de bureau Starlink pour Windows ?

Oui. Dishylink est une application de bureau gratuite pour Windows 10 et 11. L'application Starlink officielle de SpaceX n'est disponible que pour iPhone, iPad et Android.

### Faut-il une application pour utiliser Starlink sur un PC ?

Non. Un PC se connecte à Starlink en Wi-Fi ou en Ethernet comme à n'importe quel autre réseau. Une application n'est nécessaire que pour surveiller la connexion ou modifier les réglages.

### Pourquoi 192.168.100.1 ne s'ouvre-t-il pas ?

La page ne fonctionne que depuis votre réseau Starlink. Vérifiez que votre PC n'est pas connecté à un autre réseau Wi-Fi ou à un point d'accès mobile, et désactivez tout VPN. Si vous utilisez votre propre routeur avec Starlink en mode contournement, ce routeur a peut-être besoin d'une route vers l'adresse de l'antenne.

### Dishylink est-il sûr à installer ?

Dishylink est open source, et son code est disponible sur [GitHub](https://github.com/DaveyHert/dishylink). Il communique avec votre antenne et votre routeur sur votre propre réseau et n'envoie aucune télémétrie.
