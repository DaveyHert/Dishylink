---
title: "Deux étudiants ont piraté une antenne Starlink par un câble réseau : comment vérifier que la vôtre est protégée"
description: "Deux étudiants ont pris le contrôle total d'une antenne Starlink par son propre réseau. SpaceX a corrigé la faille. Voici comment ils ont fait et comment vérifier que votre antenne a le correctif."
hideSubtitle: true
publishDate: 2026-12-29T08:00:00Z
cover: ../../../assets/blog/starlink-dish-hacked.jpg
coverAlt: "Georg Felber et Johannes Berndorfer à côté d'une antenne Starlink fixée à un mât sur un toit de Vienne."
coverCredit: CySec TU Wien
tags: [News]
sourceHash: "53347fee59cf"
---

Deux étudiants de Vienne ont acheté une paire d'antennes Starlink d'occasion, les ont démontées et ont fini par prendre le contrôle total de l'appareil que des millions de personnes ont sur leur toit. Le 27 décembre, Georg Felber et Johannes Berndorfer, de la TU Wien, ont montré comment ils s'y sont pris au Chaos Communication Congress, l'une des conférences de hackers les plus connues au monde.

Le titre a de quoi inquiéter si vous en avez une, alors commençons par la bonne nouvelle : la faille est fermée depuis des mois. Les étudiants [l'ont signalée à SpaceX en mars 2026](https://www.tuwien.at/en/tu-wien/news/news-articles/news/starlink-gehackt-studierende-der-tu-wien-uebernehmen-die-volle-kontrolle-ueber-die-satellitenantenne), et SpaceX l'a corrigée avant la fin de la journée. Si votre antenne a été en ligne depuis, elle s'est presque certainement mise à jour toute seule. Le vérifier prend environ une minute, et nous allons vous montrer comment, mais il est utile de savoir d'abord ce qu'ils ont trouvé.

## Comment les étudiants ont piraté une antenne Starlink

Des antennes Starlink avaient déjà été piratées, mais seulement en les ouvrant et en intervenant sur leur électronique. Felber et Berndorfer voulaient savoir si c'était possible uniquement par logiciel.

Il leur a quand même fallu ouvrir une antenne pour commencer. Ils ont copié le logiciel depuis sa puce mémoire et l'ont étudié sur leurs propres ordinateurs, jusqu'à trouver une erreur dans l'un des programmes de SpaceX, un service appelé sxtftpd. En lui envoyant des données inattendues, ils pouvaient faire exécuter leur propre code à l'antenne. Celle-ci garde ses programmes enfermés dans des espaces séparés justement pour empêcher cela. Ils se sont donc servis d'une seconde faille, déjà connue, dans Linux pour en sortir et prendre la main sur tout l'appareil.

Une fois la méthode au point, ils n'avaient plus besoin d'ouvrir quoi que ce soit. Une connexion réseau à l'antenne suffisait. Ils disent que l'attaque a fonctionné sur trois antennes, de deux générations de matériel Starlink, et la faille porte désormais un numéro officiel, CVE-2026-90478.

## Quelqu'un pourrait-il pirater votre antenne Starlink de cette façon ?

C'est là que certains titres vont trop loin. Personne ne pouvait vous faire cela depuis l'autre bout d'Internet. Selon [le résumé des chercheurs eux-mêmes](https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/), un attaquant avait besoin d'une connexion directe à l'antenne, et ils citent deux façons de l'obtenir :

- un câble réseau branché sur l'antenne
- le routeur fourni par Starlink, lorsqu'il est en mode contournement

Le mode contournement est le réglage qu'utilisent ceux qui préfèrent confier le réseau à leur propre routeur. C'est donc à lui qu'il faut penser si vous partagez un immeuble, un bureau ou un camping avec des inconnus.

De plus, tout s'est arrêté à l'antenne. Les étudiants ont pris le contrôle des appareils qu'ils avaient devant eux. Ils ne prétendent pas avoir atteint les satellites de Starlink ni la connexion de quelqu'un d'autre.

## Comment vérifier que votre antenne Starlink a le correctif

Ce qui compte, c'est la version du logiciel de votre antenne. Les chercheurs indiquent que la version **2026.02.25**, datant d'environ le 1er mars, contient déjà le correctif. Il vous faut donc celle-ci ou une plus récente. Le numéro est une date qui commence par l'année, ce qui le rend facile à comparer.

Le plus rapide est de consulter la page de l'antenne elle-même. Connectez-vous à votre réseau Starlink, ouvrez `http://192.168.100.1` dans un navigateur et cherchez la version du logiciel. Si la page ne se charge pas, notre guide sur [l'adresse 192.168.100.1](/fr/blog/dishy-starlink-com-not-working/) passe en revue les causes habituelles.

Si vous utilisez [Dishylink](/fr/), elle est déjà à l'écran. Ouvrez le tableau de bord et repérez la carte « Terminal Starlink », où la version figure sous « Micrologiciel », à côté du modèle et du matériel de votre antenne. Dishylink est une application gratuite pour [Windows](/fr/blog/starlink-app-for-windows/) et [Mac](/fr/blog/starlink-app-for-mac/), et existe aussi en [extension de navigateur](/fr/blog/starlink-web-app/). Vous gardez ainsi la version sous les yeux après chaque mise à jour, sans avoir à la chercher.

## Que faire si le logiciel de votre Starlink n'est pas à jour

Les antennes Starlink se mettent à jour toutes seules, et vous ne pouvez pas installer une nouvelle version à la main. Si la vôtre est en retard, c'est probablement qu'elle était éteinte. Une antenne de secours dans un placard, une Mini réservée au camping ou une antenne d'occasion comme celles des étudiants pourraient encore tourner avec un ancien logiciel.

Branchez-la, offrez-lui une vue dégagée du ciel et laissez-la en ligne. L'antenne télécharge la mise à jour elle-même et redémarre pour l'installer, le plus souvent pendant la nuit. Vous pouvez voir à quel moment elle y est autorisée, et vérifier que les mises à jour ne sont pas reportées, dans l'application Starlink ou dans les réglages de Dishylink, sous « Mises à jour logicielles ». Regardez ensuite la version à nouveau le lendemain.

Profitez-en pour choisir un mot de passe Wi-Fi solide, et ne laissez pas un câble de l'antenne ou du routeur là où des inconnus pourraient s'y brancher. Cette faille n'existe plus, mais la prochaine, quelle qu'elle soit, aura peut-être besoin du même accès.

## Ce que SpaceX a fait

SpaceX s'en sort bien dans cette histoire. L'entreprise a corrigé le problème le jour où elle l'a appris, puis a invité les deux étudiants à Redmond, près de Seattle, à la fin du mois d'août pour qu'ils expliquent leur démarche à ses ingénieurs. Felber et Berndorfer disent qu'elle a depuis ajouté d'autres protections sur ses appareils, dont certaines qu'ils avaient recommandées.

Ils ont aussi été payés. La TU Wien qualifie la récompense de « substantielle » sans donner de chiffre, tandis que [Notebookcheck rapporte](https://www.notebookcheck.net/Starlink-dish-hacked-by-two-students-over-a-network-cable.1490375.0.html) que leur groupe de recherche l'évalue à 100 000 dollars. Les deux travaillent aujourd'hui avec Starlink pour rendre ses appareils plus difficiles à pirater, une fin plus heureuse que celle de la plupart des histoires qui commencent par une antenne piratée.
