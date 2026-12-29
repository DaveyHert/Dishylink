---
title: "Application Starlink pour PC Windows : les meilleures façons de gérer votre antenne"
description: "Il n'existe pas d'application Starlink officielle pour Windows 11 ou 10, alors nous en avons créé une gratuite. Voici comment télécharger Dishylink et les autres façons de gérer Starlink depuis un PC."
hideSubtitle: true
publishDate: 2026-11-10T08:00:00Z
updatedDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "Le tableau de bord de Dishylink sur un écran près d'une fenêtre, avec une antenne Starlink sur le toit et une ville à l'horizon."
tags: [Windows]
sourceHash: "0e33c0454820"
---

Si vous avez Starlink et que vous travaillez sur un PC, vous connaissez sans doute la scène. Un appel se fige ou une page met une éternité à charger, alors vous arrêtez ce que vous faites, vous cherchez votre téléphone, vous ouvrez l'application Starlink et vous essayez de comprendre, sur un petit graphique, ce qui vient de se passer. Ça marche, mais c'est une drôle de façon de vérifier la connexion de votre ordinateur alors que vous êtes assis devant.

La raison est simple : SpaceX ne propose l'application Starlink que pour iPhone, iPad et Android. Il n'existe pas d'application Starlink officielle pour Windows 11 ou Windows 10, et c'est pourquoi tant de gens en cherchent une et finissent sur de vieux fils de forum. C'est ce manque qui nous a amenés à créer [Dishylink](/fr/), une application de bureau Starlink gratuite qui fonctionne sur les deux.

Ce n'est pourtant pas la seule façon de gérer Starlink depuis un PC. Votre antenne a sa propre petite page web, votre compte Starlink s'ouvre dans n'importe quel navigateur, et il existe quelques autres options pour ceux qui aiment bricoler. Nous commencerons par Dishylink, que nous connaissons le mieux, puis nous passerons aux autres en expliquant quand chacune a du sens.

## Dishylink : une application de bureau Starlink complète pour votre PC Windows

Dishylink communique directement avec votre antenne et votre routeur par votre réseau domestique, vous n'avez donc aucun compte à créer avant de l'utiliser. En l'ouvrant, vous voyez ce que fait votre connexion à cet instant : les débits de téléchargement et d'envoi, la latence, la consommation, les pings réussis et la part du ciel qui est masquée.

![Dishylink sous Windows 11, avec des indicateurs en direct au-dessus des graphiques de débit, de latence et de consommation et une carte 3D des obstructions.](../../../assets/blog/dishylink-windows-dashboard.png)

### Consultez le débit, la latence et l'historique des pannes de votre Starlink

Ces chiffres en direct n'aident toutefois que pendant qu'un problème se produit, et la plupart sont terminés quand vous allez voir. L'antenne n'aide pas beaucoup non plus, car elle ne se souvient que des dernières minutes. C'est pourquoi Dishylink continue d'enregistrer en arrière-plan et constitue son propre historique des pannes. Si quelqu'un vous dit qu'Internet a coupé hier soir, vous pouvez remonter dans la journée, la semaine ou le mois et voir quand c'est arrivé et combien de temps cela a duré. Le panneau de disponibilité offre une vue plus large, avec un calendrier des 12 derniers mois qui montre si chaque jour a été bon ou mauvais.

Savoir quand mène à la question suivante : à qui la faute ? Pour y répondre, Dishylink trace sur le même graphique le délai jusqu'à Starlink et le délai jusqu'à votre routeur. Si les deux lignes sont calmes et qu'une vidéo saccade quand même, le problème vient probablement du site que vous utilisez. Si la ligne du routeur bondit, le problème est chez vous, et vous rapprocher du routeur sera plus utile que contacter l'assistance.

![Le panneau de latence de Dishylink, qui compare la latence de Starlink et celle du routeur sur quinze minutes.](../../../assets/shots/latency-dark.png)

Quand vous préférez un simple chiffre à un graphique, un test de débit est aussi intégré. Il mesure le téléchargement, l'envoi et la latence à travers la liaison Starlink.

![Le test de débit de Dishylink, avec le téléchargement, l’envoi et la latence mesurés avec Cloudflare.](../../../assets/shots/speedtest-dark.png)

### Vérifiez l'alignement et les obstructions de votre Starlink

Si c'est la ligne de Starlink qui bondit, il faut ensuite regarder l'antenne elle-même. Beaucoup d'antennes Starlink n'ont pas de moteurs, c'est donc à vous de bien les orienter, et une antenne parfaite en été peut être déplacée par le vent ou une échelle mal posée sans que personne ne s'en aperçoive. Le panneau d'alignement montre où pointe votre antenne et où elle voudrait pointer, en rotation comme en inclinaison. Si les deux ne correspondent pas, il vous dit de combien de degrés la tourner ou l'incliner et dans quel sens, et les cadrans bougent pendant que vous l'ajustez.

![Le panneau d’alignement de Dishylink, avec des cadrans de rotation et d’inclinaison qui montrent où pointe l’antenne et où elle devrait pointer.](../../../assets/shots/alignment-dark.png)

Une antenne bien orientée peut aussi avoir un arbre ou une cheminée devant elle. Pour cela, Dishylink dessine votre carte des obstructions sous la forme d'un dôme 3D du ciel, avec les zones masquées en rouge, afin que vous sachiez de quel côté est le problème avant de grimper pour le régler. La vue satellite en direct va encore plus loin et montre les satellites Starlink qui passent au-dessus de chez vous, ainsi que celui que votre antenne utilise probablement.

![La vue satellite en direct de Dishylink, avec des satellites traversant le ciel au-dessus d’un dôme 3D des obstructions et un faisceau vers le satellite probablement utilisé.](../../../assets/shots/satellite.png)

### Voyez quels appareils utilisent les données de votre Starlink

Parfois, l'antenne est bien orientée, le ciel est dégagé et Internet reste lent. Dans ce cas, quelque chose chez vous utilise peut-être toute la connexion. Dishylink liste chaque appareil de votre réseau avec sa bande Wi-Fi, la puissance de son signal et les données qu'il a utilisées ce mois-ci, si bien que le coupable est généralement facile à repérer.

![Le panneau d’utilisation des données de Dishylink, avec les totaux de téléchargement et d’envoi et l’utilisation par appareil.](../../../assets/shots/data-usage-dark.png)

### Suivez la consommation électrique de votre Starlink

Une antenne ne consomme pas que des données. Elle fonctionne jour et nuit, et si vous vivez hors réseau, voyagez en camping-car ou voulez simplement savoir ce qu'elle ajoute à votre facture d'électricité, sa consommation compte. L'antenne ne tient pas de total, alors Dishylink le fait pour vous. Vous voyez les watts à l'instant présent, la moyenne et l'énergie totale utilisée sur la journée, la semaine ou le mois en kWh, le chiffre qu'il vous faut pour calculer ce qu'elle coûte ou la taille de batterie nécessaire.

![Le panneau de consommation de Dishylink, avec la consommation en direct et l’énergie utilisée au fil du temps.](../../../assets/shots/power-dark.png)

### Modifiez les réglages de Starlink depuis votre PC

Une fois que vous savez ce que fait votre antenne, vous voudrez sans doute changer quelque chose. Les réglages pour lesquels vous ouvririez normalement l'application du téléphone sont donc là aussi. Vous pouvez définir des heures de veille pour économiser de l'énergie la nuit, activer la fonte de la neige avant une nuit froide, choisir quand les mises à jour peuvent redémarrer l'antenne, ou la redémarrer depuis votre bureau. Le routeur a sa propre page, où vous pouvez changer les noms et les bandes de votre Wi-Fi, utiliser un DNS personnalisé ou passer en mode contournement.

![Les réglages Starlink de Dishylink : fonte de la neige, horaire de veille, mises à jour logicielles et actions de maintenance.](../../../assets/shots/settings-starlink-dark.png)

Quand vous avez trouvé l'appareil qui dévore vos données, vous pouvez aussi agir. Dishylink peut le mettre en pause immédiatement, ou vous pouvez créer une règle et ne plus y penser. Une règle peut plafonner les données d'un appareil, le limiter à certaines heures ou lui donner accès pendant une durée précise, ce qui est bien pratique pour une console de jeux les soirs d'école.

![L’onglet Règles du réseau dans Dishylink, avec une limite de données, un horaire et un minuteur.](../../../assets/shots/network-rules-dark.png)

Mettre des appareils en pause, créer des règles et modifier vos réseaux Wi-Fi passe par votre compte Starlink, c'est pourquoi Dishylink vous demande de vous connecter pour ces actions. Tout ce que vous avez lu avant, des débits en direct à l'historique, fonctionne sans compte.

### Recevez des alertes de panne Starlink sous Windows

Rien de tout cela n'exige de garder une fenêtre ouverte toute la journée. Quand vous fermez Dishylink, il passe dans la zone de notification et continue d'enregistrer. Si l'antenne se déconnecte, surchauffe ou subit le mauvais temps, vous recevez une notification Windows classique. Si vous aimez surveiller votre débit en travaillant, ouvrez le menu de la zone de notification et choisissez « Afficher le débit dans la barre des tâches » : un petit affichage en direct reste alors au-dessus de vos autres fenêtres. Dishylink peut aussi démarrer avec Windows et se met à jour tout seul, il n'y a donc presque plus rien à gérer une fois qu'il tourne.

### Comment installer Dishylink sous Windows

L'installation prend quelques minutes :

1. [Téléchargez Dishylink pour Windows](/fr/#get). L'installateur Universal convient à la plupart des gens.
2. Lancez l'installateur.
3. Vérifiez que votre PC est connecté à votre réseau Starlink, puis ouvrez Dishylink.

Si vous préférez savoir ce que vous installez, tout le projet est open source et vous pouvez lire le code sur [GitHub](https://github.com/DaveyHert/dishylink). Ce qu'il enregistre reste sur votre PC.

Il y a une chose qu'il ne peut pas faire : configurer un kit Starlink tout neuf. Il vous faut encore l'application officielle sur un téléphone ou une tablette pour cette première configuration, et vous pourrez ensuite faire le reste depuis votre PC.

## Vérifiez votre antenne Starlink sur 192.168.100.1

Parfois, tout cela est plus que ce dont vous avez besoin. Si vous voulez seulement savoir si l'antenne est en ligne, vous pouvez le lui demander directement, car chaque antenne Starlink a sa propre petite page web. Connectez-vous à votre réseau Starlink, ouvrez n'importe quel navigateur et allez sur `http://192.168.100.1`.

La page vous dit si l'antenne est en ligne, depuis combien de temps elle fonctionne, si elle est bien alignée et si quelque chose lui cache la vue. Elle a aussi un bouton pour la redémarrer. Mais cela s'arrête à peu près là. L'antenne avait autrefois une page bien plus complète, mais Starlink l'a retirée en 2024, et celle qui reste n'affiche ni débit, ni latence, ni historique, ni réglages Wi-Fi.

Si elle ne se charge pas, c'est généralement que votre PC n'est pas vraiment sur le réseau Starlink, soit parce qu'un VPN est actif, soit parce qu'il a rejoint un autre réseau Wi-Fi. Ceux qui utilisent leur propre routeur avec Starlink en mode contournement devront peut-être aussi ajouter une route vers cette adresse avant que la page s'ouvre.

## Gérez votre facture et votre forfait Starlink sur starlink.com

Ni Dishylink ni la page de l'antenne ne peuvent changer ce que vous payez. Pour cela, connectez-vous à starlink.com, qui fonctionne dans n'importe quel navigateur et où vous trouverez votre forfait, vos factures, vos informations de paiement, vos commandes et l'assistance. C'est l'exact inverse des deux autres : le site sait tout de votre compte, mais il ne vous montrera pas ce que font votre antenne ou votre réseau domestique en ce moment.

## Peut-on utiliser l'application Starlink officielle sous Windows ?

Reste l'application officielle elle-même. Des programmes appelés émulateurs, comme BlueStacks, font tourner des applications Android sous Windows, et certains s'en servent pour ouvrir l'application Starlink sur un PC. Nous ne l'avons pas essayé nous-mêmes, et cela demande quelques compromis. Vous installez un gros programme pour une seule application, vous obtenez quand même un écran de téléphone dans une fenêtre, et l'émulateur doit être configuré pour que l'application puisse joindre votre antenne.

Si vous cherchez l'application, faites attention à l'endroit où vous la téléchargez. SpaceX ne publie pas d'installateur Starlink pour Windows, donc un site web qui en propose un ne vous donne pas l'original.

## Des outils en ligne de commande pour votre propre surveillance de Starlink

À l'autre bout, il y a ceux qui préfèrent les chiffres bruts et font leurs propres graphiques. Pour eux, il existe [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools), un ensemble de scripts Python open source qui lisent les mêmes données locales de l'antenne et les envoient vers un fichier texte ou une base de données comme InfluxDB ou SQLite. Il n'y a aucune interface, on les associe donc généralement à un outil comme Grafana. C'est un bon choix si vous avez déjà votre propre système de surveillance, et beaucoup de travail sinon.

## Quelle application Starlink pour PC choisir ?

La plupart des gens finissent par en utiliser deux. Dishylink couvre le quotidien, c'est-à-dire surveiller la connexion, revenir sur les problèmes et changer des réglages, et starlink.com s'occupe des factures. Les autres servent à des moments précis :

| Si vous voulez                                     | Utilisez                                   |
| :------------------------------------------------- | :----------------------------------------- |
| Voir votre débit, l'historique et les appareils    | Dishylink                                  |
| Vérifier que l'antenne est en ligne                | `http://192.168.100.1`                     |
| Changer de forfait ou retrouver une facture        | starlink.com                               |
| Configurer un nouveau kit                          | L'application Starlink sur votre téléphone |
| Envoyer les données vers votre propre surveillance | starlink-grpc-tools                        |

Quel que soit votre choix, vous n'aurez pas à aller chercher votre téléphone la prochaine fois qu'un appel se fige.
