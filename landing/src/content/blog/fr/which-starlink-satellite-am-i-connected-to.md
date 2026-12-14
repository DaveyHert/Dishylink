---
title: "Comment savoir à quel satellite Starlink vous êtes connecté"
description: "La vue satellite en direct de Dishylink montre le satellite Starlink que votre antenne utilise le plus probablement, avec son nom et en 3D. Voici comment l'afficher et comment il est déterminé."
publishDate: 2026-11-10T04:00:00Z
cover: ../../../assets/blog/which-starlink-satellite-am-i-connected-to.jpg
coverAlt: "La vue satellite en direct de Dishylink, avec un faisceau vers le satellite en service probable, à côté des mots « Which Starlink satellite? »."
tags: [Satellites]
sourceHash: "bd55b84a5f45"
---

Vous pouvez trouver le satellite Starlink auquel votre antenne est connectée avec Dishylink. Sa vue satellite en direct montre en 3D le ciel au-dessus de votre antenne et signale, avec son nom, le satellite que votre antenne utilise le plus probablement.

Starlink n'affiche pas cette information. L'application Starlink officielle affiche les statistiques de votre connexion et votre carte des obstructions, mais pas le satellite utilisé. La page d'état de l'antenne ne l'affiche pas non plus.

Ce guide explique pourquoi le satellite est difficile à identifier et présente trois façons de le trouver. Dishylink est notre application.

## En bref

- Une antenne Starlink passe à un autre satellite environ toutes les 15 secondes.
- L'antenne n'indique pas quel satellite elle utilise, la réponse doit donc être calculée.
- La vue satellite en direct de Dishylink calcule le satellite probable et l'affiche en temps réel.
- Vous pouvez aussi l'estimer avec une carte des satellites en direct, ou le déduire de la carte des obstructions.

## Pourquoi Starlink n'affiche pas le satellite

### Le satellite change toutes les 15 secondes

Un satellite Starlink traverse votre ciel en quelques minutes. Le réseau fait passer chaque antenne d'un satellite au suivant selon un calendrier commun de 15 secondes.

### L'antenne ne l'indique pas

Les données qu'une antenne partage sur votre réseau comprennent le débit, la latence, les obstructions, l'alignement et les alertes. Elles ne comprennent pas le satellite utilisé.

Tout outil qui nomme votre satellite le calcule à partir de trois éléments : votre position, la position de chaque satellite, et les parties de votre ciel qui sont obstruées.

## 3 façons de trouver votre satellite Starlink

| Méthode                                    | Précision                | Effort                                      |
| :----------------------------------------- | :----------------------- | :------------------------------------------ |
| 1. La vue satellite en direct de Dishylink | Une estimation soignée   | Ouvrir l'application                        |
| 2. Une carte des satellites en direct      | Une estimation grossière | Comparer la carte avec votre antenne        |
| 3. La méthode de la carte des obstructions | La plus précise          | Captures répétées et mise en correspondance |

## 1. La vue satellite en direct de Dishylink (recommandé)

[Dishylink](/fr/) est une application Starlink gratuite et open source pour Mac, Windows et les navigateurs. Sa vue satellite montre les satellites au-dessus de votre antenne et identifie celui qui vous dessert le plus probablement.

![La vue satellite en direct de Dishylink : des satellites traversent le ciel au-dessus d'un dôme d'obstructions en 3D, avec un faisceau vers le satellite en service probable.](../../../assets/shots/satellite.png)

### Comment ouvrir la vue satellite

1. [Téléchargez Dishylink](/fr/#get) et ouvrez-le en étant connecté à votre réseau Starlink.
2. Sur le tableau de bord, cliquez sur Vue satellite en direct dans le panneau Obstructions.
3. Définissez votre emplacement. Vous pouvez coller des coordonnées, utiliser la localisation de votre navigateur ou une estimation à l'échelle de la ville.

### Ce qu'affiche la vue satellite

- Chaque satellite Starlink actuellement au-dessus de vous, en mouvement en temps réel
- Un faisceau entre votre antenne et le satellite en service probable, avec son nom (par exemple `STARLINK-31437`)
- L'élévation et la distance du satellite
- Le nombre de satellites au-dessus de vous, et combien votre antenne pourrait en utiliser
- Vos obstructions, dessinées sur le même dôme
- Les détails de passage de n'importe quel satellite sur lequel vous cliquez

### Comment Dishylink identifie le satellite

1. Il charge l'orbite de chaque satellite Starlink. SpaceX fournit ces données et CelesTrak les publie.
2. Il utilise votre position pour calculer où se trouve chaque satellite dans votre ciel.
3. Il écarte les satellites trop bas. Une antenne utilise les satellites situés à plus de 25 degrés d'élévation environ.
4. Il écarte les satellites situés derrière une obstruction de votre carte des obstructions.
5. Il retient le satellite restant le plus haut.
6. Il répète cette sélection toutes les 15 secondes, au rythme du calendrier de transfert de Starlink.

L'application indique le résultat comme « Satellite en service probable », car il s'agit d'une estimation. L'antenne ne confirme pas quel satellite elle utilise.

### Pourquoi Dishylink a besoin de votre position

Depuis mai 2026, les antennes des forfaits résidentiels ne partagent plus leur position GPS avec les applications de votre réseau. Dishylink vous demande votre position une seule fois et la stocke sur votre ordinateur.

## 2. Une carte des satellites en direct

Vous pouvez faire une estimation grossière sans rien installer.

### Étapes

1. Ouvrez une carte des satellites en direct comme [satellitemap.space](https://satellitemap.space) et trouvez votre emplacement.
2. Regardez les satellites Starlink qui passent au-dessus de vous.
3. Vérifiez l'orientation de votre antenne. L'alignement est indiqué dans l'application Starlink et sur la page d'état de l'antenne, à l'adresse `http://192.168.100.1`.
4. Trouvez le satellite le plus haut dans la partie du ciel vers laquelle votre antenne est tournée.

### Limites

- La carte montre où se trouvent les satellites, pas celui qu'utilise votre antenne.
- La carte ne connaît pas vos obstructions.
- Le satellite change toutes les 15 secondes.

## 3. La méthode de la carte des obstructions

Cette méthode est précise mais lente. C'est celle qu'ont utilisée [des chercheurs](https://arxiv.org/abs/2307.00402) pour étudier la façon dont Starlink attribue les satellites.

Pendant qu'un satellite dessert votre antenne, celle-ci enregistre la trajectoire qu'elle a suivie dans le ciel. Cette trajectoire apparaît comme une nouvelle trace sur la carte des obstructions. En faisant correspondre la trace aux orbites publiées des satellites, on identifie le satellite.

Pour utiliser cette méthode, vous devez capturer la carte des obstructions à plusieurs reprises et faire la correspondance vous-même. [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) peut enregistrer la carte des obstructions sous forme d'images.

## Questions fréquentes

### L'application Starlink indique-t-elle à quel satellite je suis connecté ?

Non. L'application Starlink affiche les statistiques de connexion et votre carte des obstructions, mais pas le satellite utilisé.

### À quelle fréquence une antenne Starlink change-t-elle de satellite ?

Environ toutes les 15 secondes. Les changements suivent un calendrier commun à toutes les antennes.

### Combien de satellites Starlink se trouvent au-dessus de moi ?

Le nombre dépend de votre position et change en permanence. La vue satellite de Dishylink indique combien de satellites sont au-dessus de vous et combien sont assez hauts pour que votre antenne puisse les utiliser.

### Connaître le satellite aide-t-il à réparer une mauvaise connexion ?

Pas directement, car vous ne pouvez pas choisir votre satellite. Cela vous aide à comprendre les obstructions. Si votre connexion coupe chaque fois que le satellite probable passe derrière le même arbre, vous savez quoi élaguer ou où déplacer l'antenne.
