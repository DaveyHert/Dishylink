---
title: "dishy.starlink.com ne fonctionne pas ? Utilisez plutôt cette adresse"
description: "dishy.starlink.com ne s'ouvre plus. Utilisez 192.168.100.1 pour un coup d'œil rapide, ou retrouvez gratuitement un tableau de bord Starlink complet sur votre ordinateur avec Dishylink."
hideSubtitle: true
publishDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-dish-on-lawn.jpg
coverAlt: "Une antenne Starlink blanche et rectangulaire sur son support, posée sur une pelouse, avec son câble dans l'herbe."
coverCredit: BugWarp, Wikimedia Commons, CC BY-SA 4.0
tags: [Browser]
sourceHash: "84432dcc6070"
---

Pendant des années, les utilisateurs de Starlink pouvaient taper dishy.starlink.com dans un navigateur et voir comment se portait leur antenne. Il n'y avait ni application à installer, ni connexion, ni mot de passe. C'était la façon la plus simple de vérifier son débit ou de comprendre une panne depuis un ordinateur, et beaucoup d'anciens guides et de messages de forum la recommandent encore.

Si vous essayez aujourd'hui, vous attendrez probablement un moment avant d'obtenir une erreur ou une page blanche. Cela ne veut pas dire que votre antenne a un problème. Starlink a retiré l'ancienne page en 2024, et ce nom n'ouvre plus rien d'utile.

Il y a deux façons de retrouver cette vue sur votre ordinateur. L'antenne conserve une petite page d'état à une autre adresse, suffisante pour une vérification rapide. Pour les chiffres en direct et l'historique, qui faisaient l'intérêt de l'ancienne page, il y a [Dishylink](/fr/), le tableau de bord Starlink gratuit que nous avons créé. Voici comment utiliser les deux.

## Vérifiez votre antenne sur 192.168.100.1

Votre antenne a toujours sa propre page, et on y accède par un numéro plutôt que par un nom :

`http://192.168.100.1`

Saisissez-la exactement ainsi, avec le `http://`, en étant connecté à votre réseau Starlink. La page vient de l'antenne elle-même, elle s'ouvre donc même quand votre connexion Internet est coupée.

![La page d’état de l’antenne Starlink, qui indique que l’antenne est en ligne, sa version logicielle, sa durée de fonctionnement et son alignement.](../../../assets/blog/starlink-dish-status-page.jpg)

La page vous dit si l'antenne est en ligne, depuis combien de temps elle fonctionne, si elle est alignée et si quelque chose lui cache le ciel. Elle comporte aussi un bouton pour redémarrer l'antenne. Mais elle s'arrête là. Pas de débit, pas de latence, pas d'historique des pannes ni de réglages, alors que c'est surtout pour cela que l'on ouvrait l'ancienne page.

## Pourquoi dishy.starlink.com ne fonctionne plus

dishy.starlink.com n'a jamais été un site web ordinaire. C'est un nom qui renvoie vers `192.168.100.1`, l'adresse qu'utilise chaque antenne Starlink sur votre propre réseau. Derrière se trouvait un portail web complet intégré à l'antenne, où l'on pouvait aussi modifier des réglages sans téléphone.

Starlink a [désactivé ce portail](https://www.dishytech.com/starlink-dish-web-portal-is-no-longer-working/) vers la fin mars 2024. La page d'état, plus simple, a pris sa place depuis, mais l'ancien nom est resté sur le bord de la route.

Nous l'avons testé en décembre 2026 sur une antenne équipée de la version logicielle 2026.12.09, et deux choses bloquent.

La première est votre navigateur. Quand vous tapez un nom, Chrome essaie d'abord la version sécurisée, `https://`. L'antenne ne répond pas en `https://`, vous attendez donc avant d'obtenir une erreur.

La seconde est l'antenne. Même si le nom finit par s'ouvrir en simple `http://`, la page contient une règle de sécurité qui énumère les adresses depuis lesquelles elle peut se charger, et dishy.starlink.com n'y figure pas. Votre navigateur applique la règle, bloque le reste de la page et ne vous montre rien.

Le numéro évite ces deux problèmes, c'est donc lui qu'il faut mettre en favori. Votre navigateur le signalera comme « Non sécurisé ». C'est normal, car la page vient de l'antenne sur votre propre réseau et n'utilise pas `https://`.

## Si 192.168.100.1 ne s'ouvre pas non plus

**Vérifiez le https.** Si la barre d'adresse affiche `https://`, supprimez-le et saisissez l'adresse complète avec `http://` au début.

**Vérifiez votre connexion.** La page ne s'ouvre que depuis votre réseau Starlink. Coupez votre VPN et assurez-vous de ne pas utiliser les données mobiles ou un autre réseau Wi-Fi.

**Vous utilisez votre propre routeur ?** Avec Starlink en mode contournement, votre routeur ne sait peut-être pas où trouver l'antenne. Ajouter une route statique vers `192.168.100.1` par le port où Starlink est branché règle généralement le problème.

Si rien de tout cela n'aide, débranchez l'antenne, attendez 30 secondes et rebranchez-la.

## Dishylink : un meilleur tableau de bord Starlink que dishy.starlink.com

Une fois la page ouverte, vous remarquerez à quel point elle est vide par rapport à l'ancienne. C'est pour cela que nous avons créé Dishylink. Il lit la même antenne, à la même adresse, sur votre propre réseau, mais il transforme tout ce qu'elle sait en un tableau de bord complet. Vous l'ouvrez et vous voyez vos débits de téléchargement et d'envoi, la latence, la consommation, les pings réussis et les obstructions, le tout en direct.

![Le tableau de bord de Dishylink, avec des graphiques en direct du débit, de la latence et de la consommation, une carte 3D des obstructions et une liste des pannes récentes.](../../../assets/blog/dishylink-browser-dashboard.png)

Il remonte aussi plus loin que l'ancienne page. L'antenne ne garde que les mesures des dernières minutes, si bien que les traces d'un problème ont souvent disparu quand vous le cherchez. Dishylink continue d'enregistrer en arrière-plan : si Internet tombe pendant la nuit, vous voyez le matin quand c'est arrivé et combien de temps cela a duré.

À partir de là, vous pouvez chercher la cause. Dishylink indique de combien de degrés tourner ou incliner une antenne mal alignée, dessine vos obstructions sous forme de carte 3D du ciel et liste chaque appareil de votre réseau avec les données qu'il a utilisées. Vous modifiez des réglages comme la fonte de la neige et l'horaire de veille depuis la même fenêtre, et vous recevez une notification quand l'antenne passe hors ligne.

| Ce que vous voulez voir ou faire                | 192.168.100.1          | Dishylink                           |
| :---------------------------------------------- | :--------------------- | :---------------------------------- |
| Si l'antenne est en ligne                       | Oui                    | Oui, avec des alertes               |
| Débit et latence en direct                      | Non                    | Oui                                 |
| Historique des pannes                           | Non                    | Oui                                 |
| Alignement                                      | Alignée ou non         | Degrés de rotation et d'inclinaison |
| Obstructions                                    | Gênée ou non           | Carte 3D du ciel                    |
| Consommation électrique et données par appareil | Non                    | Oui                                 |
| Réglages de l'antenne                           | Redémarrage uniquement | Oui                                 |

Si vous aimiez l'ancienne page parce qu'elle s'ouvrait dans un navigateur, le plus proche est l'[extension](/fr/blog/starlink-web-app/) pour Chrome, Edge et Firefox, qui met tout le tableau de bord à portée de clic. Il existe aussi une application pour [Windows](/fr/blog/starlink-app-for-windows/) et [Mac](/fr/blog/starlink-app-for-mac/), qui continue d'enregistrer après la fermeture de la fenêtre. Toutes sont gratuites et open source, et vous n'avez pas besoin de compte pour surveiller votre connexion. Seules quelques actions, comme mettre un appareil en pause ou modifier vos réseaux Wi-Fi, demandent de vous connecter à Starlink.

[Téléchargez Dishylink](/fr/#get) en étant connecté à votre réseau Starlink, puis ouvrez-le : il devrait trouver votre antenne tout seul. Si `192.168.100.1` s'ouvre dans votre navigateur, Dishylink peut aussi joindre l'antenne.
