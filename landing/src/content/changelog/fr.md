# Journal des modifications

Toutes les modifications notables de Dishylink sont consignées ici.

## [1.4.0] - 2026-12-23

### Réseaux Wi-Fi

- Paramètres › Routeur permet désormais de gérer vos réseaux Wi-Fi, avec les
  mêmes options que l'application Starlink officielle : nom, mot de passe,
  Séparer les réseaux 2,4 / 5 GHz, réseau masqué, mode réseau (Par défaut,
  Invités ou Auto) et sous-réseau. Vous pouvez ajouter des réseaux et supprimer
  n'importe lequel, sauf le réseau principal. Après l'enregistrement, Dishylink
  affiche le compte à rebours du rechargement du Wi-Fi et confirme si le routeur
  reflète bien la modification. (#110)

### Disponibilité

- Un nouveau panneau Disponibilité et SLA affiche votre disponibilité, le
  nombre de coupures, le temps moyen entre pannes et le temps moyen de
  rétablissement, avec un calendrier sur 12 mois de la qualité quotidienne de
  la connexion. La disponibilité est calculée à partir des coupures Starlink,
  rapportées au temps pendant lequel l'enregistreur d'historique tournait. (#94)
- L'enregistreur d'historique conserve désormais 12 mois glissants
  d'enregistrements minute par minute.

### Mise en pause des appareils

- « Tout mettre en pause » met en pause d'un coup tous les appareils du
  réseau, et vous laisse choisir ceux qu'il concerne. (#106)
- La pause programmée bloque les appareils choisis la nuit ou les jours que
  vous indiquez, et apparaît comme une règle que vous pouvez modifier ou
  supprimer dans Règles. (#106)
- Ni l'un ni l'autre ne met jamais en pause l'ordinateur sur lequel tourne
  Dishylink.
- La suppression d'une règle demande toujours une confirmation.

### Trouver l'antenne et le routeur

- L'adresse de l'antenne peut être modifiée dans Paramètres, pour une Starlink
  Mini branchée derrière un autre routeur. Les deux réglages d'adresse ont un
  bouton Réinitialiser.
- Quand l'application Starlink déplace le routeur hors de 192.168.1.1,
  Dishylink le retrouve sur les autres sous-réseaux de Starlink sans qu'on lui
  indique la nouvelle adresse. (#120)
- Sous Docker, `HOST_LAN_IP` peut inclure une longueur de préfixe afin qu'un
  routeur déplacé soit lui aussi retrouvé. (#120)

### Plus rapide et plus léger

- L'application de bureau consomme beaucoup moins de processeur et de mémoire
  au repos. (#114)
- Quand le routeur ne répond plus, Dishylink l'interroge moins souvent au lieu
  d'empiler les requêtes, et revient au rythme normal dès qu'il répond. Les
  requêtes vers l'antenne et le routeur abandonnent au bout de 10 secondes.
  (#114, #116, #125)
- La fenêtre ne gonfle plus en mémoire tant qu'elle reste masquée. (#118)
- Fermer le panneau Réseau ou Paramètres libère l'historique de ses appareils
  et arrête ses requêtes au routeur, même s'il est fermé avant qu'elles
  aboutissent. (#119, #121)
- L'enregistreur d'historique écrit environ dix fois moins sur le disque.
  (#115)

### Corrections

- Le programme d'installation Windows ARM64 n'omet plus Dishylink.exe et ses
  fichiers. (#87)
- Un cycle de facturation sans données utilisées affiche « Aucune donnée
  utilisée pendant ce cycle de facturation. » au lieu d'un graphique vide.
- Laisser le pointeur sur un graphique pendant que ses mesures changent ne
  fait plus planter le tableau de bord. (#117)

## [1.3.1] - 2026-11-02

### Corrections

- Dishylink ne ralentit plus sur les réseaux chargés. La liste des événements
  n'affiche que ce qui est à l'écran et cesse de se redessiner chaque seconde :
  un journal contenant des centaines de changements de bande Wi-Fi ne coûte
  plus rien tant qu'il reste affiché.
- La connexion à Starlink est de nouveau conservée. Starlink envoie désormais
  son jeton de connexion en plusieurs morceaux ; Dishylink n'en gardait qu'un
  et se retrouvait déconnecté au lancement suivant. Il conserve maintenant
  tous les morceaux et enregistre chaque renouvellement.

### Alignement

- Le cadran Inclinaison marque d'une ligne pointillée l'inclinaison idéale de
  l'antenne, vers laquelle tend la recommandation d'inclinaison. (#86)

### Autres changements

- L'extension de navigateur s'appelle désormais « Dishylink: Starlink Desktop
  App (Unofficial) ».
- L'avis de mise à jour du menu Assistance et plus ouvre dishylink.com, où
  vous choisissez le téléchargement adapté à votre ordinateur.
- Le README explique comment ouvrir l'application Mac la première fois,
  puisqu'elle n'est pas encore signée avec un Apple Developer ID.

## [1.3.0] - 2026-10-23

### Langues

- Dishylink est désormais disponible en anglais, espagnol, français, allemand
  et portugais. Choisissez la langue dans Paramètres › Application ; elle
  s'applique aussi aux notifications et à la barre des menus. (#72)

### Rapports post-mortem des pannes

- À la fin d'une panne, l'enregistreur d'historique résume les cinq minutes
  qui l'ont précédée : latence, débit, fonte de la neige, la cause indiquée
  par l'antenne elle-même, et toute surchauffe survenue pendant la panne.
  Ouvrez-le en cliquant sur la panne dans le journal des événements, et
  copiez-le en texte ou en JSON pour le partager. Les rapports sont conservés
  30 jours. (#28)

### Format de l'heure

- Paramètres › Application propose un choix de format de l'heure :
  Automatique, 12 heures ou 24 heures. Automatique suit votre langue. Ce choix
  s'applique à toutes les heures affichées dans l'application. (#84)

### Journal des événements

- Survoler l'heure d'un événement affiche sa date. (#36)
- Un changement de bande indique l'appareil, la bande qu'il a quittée et celle
  qu'il a rejointe. Cliquer sur l'appareil l'ouvre dans le panneau Réseau.
  (#80)
- Le point de chaque événement porte la même classification Panne, Dégradé ou
  Info que ses détails, et les lignes restent alignées quelle que soit la
  largeur de chaque heure. Une interruption de ping, de liaison descendante ou
  de cause inconnue de moins de huit secondes est classée Dégradé. (#82)

### Autres ajouts

- Après une mise à jour, Dishylink présente une seule fois les nouveautés dans
  une note de version.

### Corrections

- La réinitialisation d'usine de l'antenne dans Paramètres › Starlink
  fonctionne de nouveau. L'antenne y répondait par « Unimplemented ». (#83)
- Les mouvements erratiques des graphiques sont désormais stabilisés : les
  graphiques ne redessinent plus leurs anciens points chaque seconde. (#69)
- Une adresse de routeur enregistrée dans Paramètres est prise en compte par
  le diagnostic du routeur sans rechargement. (#79)
- La légende de latence reste sur une seule ligne aux largeurs réduites. (#53)

## [1.2.0] - 2026-09-18

### Utilisation par appareil

- Dishylink n'impute plus ses propres vérifications à l'appareil sur lequel il
  tourne. Il mesure ce que coûtent ses propres interrogations et le déduit
  avant d'enregistrer un chiffre : la machine qui l'exécute affiche donc
  l'utilisation que vous avez faite, et non celle de la surveillance. Les
  recherches de satellites ne lui sont plus imputées non plus, et les lignes
  enregistrées conservent leurs chiffres bruts.
- La note expliquant que le chiffre d'un appareil inclut encore les propres
  vérifications de Dishylink n'apparaît plus que là où vous pouvez agir.

### Règles réseau

- Un appareil filaire est désormais signalé comme tel dans le sélecteur de
  règles. Le routeur ne tient aucun compteur d'octets pour les clients
  filaires, donc un quota de données n'a rien à y mesurer. Le temps de
  connexion peut toujours être encadré par un horaire ou un minuteur.
- Le sélecteur liste tous les appareils du réseau, et pas seulement ceux pour
  lesquels un relevé d'utilisation existe.
- Une règle, ou la place d'un appareil dans un groupe, n'est plus perdue
  pendant que l'appareil est absent. L'absence était interprétée comme une
  suppression. Une règle prend fin quand vous supprimez la règle, ou le relevé
  de l'appareil.
- Un appareil dont les relevés ont été fusionnés ouvre de nouveau sa propre
  limite, et non une limite vide.

### Latence

- Historique de la qualité de la latence, avec des histogrammes minute par
  minute et son propre tableau de bord. (#34)

### Bureau, navigateur et hébergement

- L'icône de la barre des menus macOS peut s'accorder avec le reste de la
  barre des menus, ou être masquée pour n'afficher que le débit. (#38)
- Ouvrir Dishylink alors qu'il tourne déjà ramène la fenêtre ouverte au
  premier plan au lieu d'échouer. (#43)
- Les nœuds maillés peuvent être renommés depuis l'onglet Nœuds.
- Le tableau de bord web et l'enregistreur d'historique sont distribués sous
  forme d'images Docker. (#16)
- Dishylink est désormais disponible sur la boutique Edge Add-ons.

### Autres ajouts

- Dishylink vous demande une fois si vous accepteriez de le noter, et
  séparément si vous aideriez à le financer. « Peut-être plus tard » repose la
  question deux jours après, « Ne plus demander » y met fin, et donner suite à
  l'une ou l'autre demande y met fin définitivement.

### Corrections

- L'enregistreur d'historique ne bute plus sur son propre dossier de données
  quand une seconde instance démarre dans le même processus.

## [1.1.0] - 2026-08-22

### Règles réseau

- Appliquez une règle à un seul appareil, ou à un groupe d'appareils, sous
  l'une de trois formes : une **limite** qui met en pause une fois une
  quantité de données consommée, un **horaire** qui met en pause en dehors des
  heures que vous fixez, ou un **minuteur** qui met en pause à la fin d'un
  compte à rebours.
- Une limite fonctionne sur une base quotidienne, hebdomadaire, mensuelle,
  personnalisée, sur le cycle de facturation Starlink, ou ponctuelle. Pour un
  groupe, son quota est soit partagé entre les appareils, soit appliqué à
  chacun d'eux séparément.
- Un horaire comprend plusieurs plages : « de 16 h à 20 h en semaine, de 9 h à
  21 h le week-end » forme une seule règle au lieu de deux. Les plages
  s'appliquent aux jours de la semaine choisis ou entre des dates choisies,
  peuvent passer minuit, et conservent les heures fixées lors d'un changement
  d'heure.
- Un minuteur décompte à partir du moment où vous l'enregistrez, et dure au
  maximum 24 heures.
- Les appareils sont automatiquement mis en pause une fois une règle épuisée,
  et libérés au début du cycle suivant.
- La consommation d'un appareil est correctement reportée quand sa limite est
  modifiée en cours de cycle, et survit à un redémarrage de l'application ou
  de l'antenne sans être comptée deux fois.
- Six mois d'historique d'utilisation par appareil sont désormais conservés.
- Un appareil soumis à une règle est signalé dans la liste du réseau, la règle
  et son état étant accessibles depuis la fiche détaillée de l'appareil.
- Les volumes d'un téraoctet ou plus sont désormais affichés en To.

### Compte Starlink et contrôle par le cloud

- Liez un compte Starlink pour lire la liste des clients, la configuration de
  l'antenne et les noms des appareils via le cloud quand le réseau local ne
  peut pas les fournir, avec nouvelle tentative automatique et basculement
  entre serveurs périphériques si l'un d'eux cesse de répondre.
- Renommez et mettez en pause des appareils via le compte lié, y compris
  depuis l'extension de navigateur.
- Dishylink refuse de mettre en pause l'appareil sur lequel il tourne, quel
  que soit le réseau.

### Mode contournement

- Activez ou désactivez le mode contournement du routeur depuis l'application.
- Un routeur contourné est reconnu comme contourné plutôt que comme absent :
  les panneaux le disent clairement, et son silence sur le réseau ne
  déclenche aucune alerte.

### Configuration du routeur

- Modifiez le sous-réseau et les serveurs DNS du routeur.
- Joignez et gérez un routeur qui n'est pas à l'adresse par défaut
  192.168.1.1.
- Réinitialisez le routeur aux paramètres d'usine. Un routeur en mode
  contournement ne répond plus sur le réseau local, sa réinitialisation passe
  donc par le compte lié.

### Autres ajouts

- Réinitialisation d'usine de l'antenne, derrière la même confirmation armée
  que celle du routeur.
- L'état des mises à jour logicielles en attente de l'antenne et du routeur
  s'affiche désormais sur le tableau de bord.
- Un sélecteur d'heure pour l'horaire de veille.
- Affichage du débit en direct dans la barre des menus macOS, activé par
  défaut.
- Les icônes de gravité (info/avertissement/erreur) partagent désormais un
  même composant et une même échelle de couleurs dans toute l'application.
- Choisissez ce que compte le badge de la barre d'outils de l'extension :
  toutes les alertes, uniquement les pannes qu'un appareil a signalées
  lui-même, ou rien du tout. Être loin de votre Starlink est indiscernable
  d'un appareil en panne, c'est pourquoi l'option intermédiaire exclut les
  deux cas.

### Corrections

- L'application de bureau n'affiche plus « A JavaScript error occurred in the
  main process » quand le réseau disparaît sous elle : sortie de veille,
  connexion d'un VPN ou passage du routeur en mode contournement. Les erreurs
  qui ne sont pas une perte de connexion apparaissent toujours exactement
  comme avant.
- Une modification du routeur qui a expiré ne prétend plus que Starlink l'a
  refusée. Rien n'a répondu, ce qui n'est pas la même chose qu'un refus.
- Un kit sans routeur Starlink ne signale plus « Le routeur ne répond pas ».
  Il n'y a rien à joindre : ce silence n'est donc ni annoncé, ni compté sur la
  cloche, ni enregistré comme une coupure. La vérification apparaît toujours
  dans la liste État, puisqu'elle n'a pas été exécutée.
- Les requêtes d'une autre origine vers les routes cloud sont rejetées.
- L'enregistreur d'historique n'est accessible qu'à la machine sur laquelle il
  tourne.
- Mise en page du tableau de bord : plus d'espace sous la dernière rangée, une
  fenêtre par défaut plus large, un contraste plus stable des boutons
  secondaires dans les deux thèmes, et un bouton de renommage qui garde sa
  largeur pendant un enregistrement.
