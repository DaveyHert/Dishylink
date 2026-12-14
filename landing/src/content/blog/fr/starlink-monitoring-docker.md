---
title: "Starlink dans Docker : 3 façons de surveiller votre antenne depuis un conteneur"
description: "Dishylink fait tourner un tableau de bord Starlink complet et un enregistreur permanent dans un seul conteneur Docker. Voici comment l'installer, et comment se comparent deux autres options en conteneur."
publishDate: 2026-11-10T05:00:00Z
cover: ../../../assets/blog/starlink-monitoring-docker.jpg
coverAlt: "Le panneau de consommation de Dishylink et la commande « docker compose up --build », à côté des mots « Starlink in Docker »."
tags: [Docker]
sourceHash: "bab3f1c5fd08"
---

Vous pouvez surveiller Starlink depuis un conteneur Docker sur un Raspberry Pi ou un serveur domestique. Dishylink fait tourner un tableau de bord Starlink complet et un enregistreur dans un seul conteneur, pour que votre connexion soit enregistrée en continu.

C'est important, car une antenne Starlink ne conserve que les dernières minutes de son propre historique. Pour voir ce qui s'est passé pendant la nuit ou comparer un mois à un autre, un enregistreur séparé doit tourner en permanence.

Ce guide explique comment faire tourner Dishylink dans Docker et le compare à deux autres options en conteneur. Dishylink est notre application. Les informations sur les deux autres proviennent de leur documentation en novembre 2026.

## En bref

- Dishylink fait tourner un tableau de bord et un enregistreur Starlink dans un seul conteneur.
- starlink-grpc-tools exporte les données Starlink vers une base de données comme InfluxDB.
- Un exportateur Prometheus fournit des métriques Starlink pour Prometheus et Grafana.
- Les trois options exigent que l'hôte Docker soit sur votre réseau Starlink.

## Prérequis

- Docker avec Docker Compose
- Un ordinateur connecté à votre réseau Starlink. L'antenne ne répond à `192.168.100.1` que depuis ce réseau.
- Pour un Raspberry Pi : un Pi 4 ou Pi 5 avec l'OS 64 bits et 4 Go de mémoire

## 3 façons de surveiller Starlink avec Docker

| Méthode                      | Ce que vous obtenez                                | Idéal pour                                  |
| :--------------------------- | :------------------------------------------------- | :------------------------------------------ |
| 1. Dishylink                 | Un tableau de bord et un enregistreur              | Un tableau de bord prêt à l'emploi          |
| 2. starlink-grpc-tools       | Des scripts qui exportent les données de l'antenne | Une installation InfluxDB ou MQTT existante |
| 3. Un exportateur Prometheus | Des métriques pour Prometheus                      | Un Prometheus et un Grafana existants       |

## 1. Dishylink (recommandé)

[Dishylink](/fr/) est une application Starlink gratuite et open source. Son conteneur comprend le tableau de bord web et l'enregistreur d'historique.

### Comment faire tourner Dishylink dans Docker

1. Clonez le dépôt et démarrez le conteneur :

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   docker compose up --build
   ```

2. Ouvrez `http://localhost:8080` dans un navigateur.
3. Pour ouvrir le tableau de bord depuis un autre appareil de votre réseau, utilisez l'adresse IP de l'hôte avec le port 8080.

### Ce que vous obtenez

- Le tableau de bord Dishylink complet : débit, latence, consommation, pings réussis, obstruction du ciel, carte des obstructions et appareils connectés
- Les mêmes commandes de l'antenne et du routeur que dans l'application de bureau
- Un enregistrement continu, avec un historique par jour, semaine et mois
- Un historique stocké dans un volume Docker, conservé lors des redémarrages et des reconstructions

![Le tableau de bord de Dishylink, avec des tuiles en direct au-dessus des graphiques de débit, de latence et de consommation.](../../../assets/shots/dashboard-dark.png)

### Remarques

- Il n'existe pas d'image préconstruite. Docker Compose construit l'image sur votre machine, ce qui prend quelques minutes la première fois.
- L'image se construit pour amd64 et arm64. Cela couvre un PC classique, un Mac Apple silicon et un Raspberry Pi 64 bits.
- Sur Docker Desktop, n'activez pas le réseau hôte. Le port publié suffit.
- Ne faites tourner qu'un seul enregistreur par réseau. Si l'application de bureau Dishylink enregistre déjà, un second enregistreur double les requêtes envoyées à votre routeur.

## 2. starlink-grpc-tools

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) est un ensemble de scripts Python open source qui lisent les données locales de l'antenne. Le projet publie une image de conteneur pour amd64 et arm64 :

```sh
docker pull ghcr.io/sparky8512/starlink-grpc-tools
```

### Ce qu'il fait

- Produit l'état sous forme de texte ou de CSV
- Envoie les données vers InfluxDB, SQLite, MQTT ou Prometheus
- Lance par défaut le script InfluxDB, qui nécessite un serveur InfluxDB

Ces outils ne comprennent pas de tableau de bord. Vous créez les graphiques vous-même, généralement avec Grafana.

## 3. Un exportateur Prometheus

[starlink_exporter](https://github.com/danopstech/starlink_exporter) est un exportateur Prometheus pour Starlink. Il lit l'antenne et expose ses métriques sur le port 9817. Le projet fournit une image de conteneur, et sa documentation renvoie vers un tableau de bord Grafana.

Vous devez faire tourner Prometheus et Grafana vous-même. Vérifiez l'activité récente du projet avant de vous y fier, car Starlink modifie de temps en temps ses données locales.

## Quelle option choisir ?

- Pour un tableau de bord prêt à l'emploi, utilisez Dishylink.
- Si vous utilisez déjà InfluxDB ou MQTT, utilisez starlink-grpc-tools.
- Si vous utilisez déjà Prometheus et Grafana, utilisez un exportateur Prometheus.

## Questions fréquentes

### Peut-on surveiller Starlink sur un Raspberry Pi ?

Oui. Dishylink et starlink-grpc-tools fonctionnent tous deux sur arm64. Pour Dishylink, utilisez un Pi 4 ou Pi 5 avec l'OS 64 bits et 4 Go de mémoire.

### Le conteneur a-t-il besoin de mes identifiants Starlink ?

Non. Les trois options lisent l'antenne via votre réseau local sans compte. Dishylink propose une connexion facultative à votre compte Starlink, qui ajoute les informations de votre forfait et de votre facturation.

### Pourquoi le conteneur n'affiche-t-il aucune donnée ?

Le plus souvent, l'hôte Docker n'est pas sur le réseau Starlink, ou il est connecté via un VPN. Ouvrez `http://192.168.100.1` dans un navigateur sur l'hôte. Si la page ne se charge pas, le conteneur ne peut pas joindre l'antenne.

### Est-ce que cela ralentit ma connexion Internet ?

Non. Ces outils lisent de petits messages d'état de l'antenne et du routeur sur votre réseau local. Votre trafic Internet ne passe pas par eux.
