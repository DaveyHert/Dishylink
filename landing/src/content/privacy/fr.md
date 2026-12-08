# Politique de confidentialité

Dishylink est une application open source qui surveille les performances et
l'état de votre Starlink. Cette page décrit ce que l'application fait de vos
données.

## Ce qui reste sur votre machine

Dishylink communique directement avec votre antenne et votre routeur via votre
propre réseau local, y compris lorsque sa fenêtre est fermée. Tout ce qu'il
mesure — débit, latence, consommation, obstructions, pannes, événements
thermiques, températures des radios, listes d'appareils — est écrit dans le
stockage local de votre machine et n'est jamais transmis nulle part. Il n'y a
pas de serveur, pas d'outil d'analyse et aucune collecte de télémétrie de
notre part. Nous ne voyons pas vos données ; nous ne les recevons jamais.

## La fonction facultative « Connecter un compte »

Si vous choisissez de vous connecter avec votre propre compte Starlink
(l'onglet « Compte Starlink »), l'application ouvre une fenêtre de connexion
Starlink et conserve la session qui en résulte uniquement sur votre appareil :

- Sur ordinateur, la session est stockée dans le répertoire de données local
  de l'application, chiffrée avec le trousseau de votre système d'exploitation
  lorsqu'il est disponible.
- Dans l'extension de navigateur, la session est stockée dans l'espace de
  stockage propre à l'extension, à l'intérieur de votre profil de navigateur.
  Aucun site web ni aucune autre extension ne peut la lire. Elle n'est pas
  chiffrée au repos : tout ce qui a accès à votre profil de navigateur sur le
  disque pourrait donc la lire.
- La session sert uniquement à lire vos propres données de forfait, de
  facturation et d'utilisation directement depuis `starlink.com` en votre nom,
  et à mettre en pause et reprendre des appareils de votre propre réseau
  lorsqu'une règle réseau que vous avez configurée l'exige.
- Elle n'est jamais envoyée ni à nous ni à aucun tiers — nous n'avons aucun
  serveur qui pourrait la recevoir. Déconnecter le compte efface la session
  stockée. Dans l'extension, la déconnexion n'efface que la copie de
  Dishylink — votre propre connexion à starlink.com dans le navigateur reste
  active.

Cette fonction est entièrement facultative. Si vous ne vous connectez jamais,
aucune session de compte Starlink n'est créée ni stockée.

## Tiers

La seule exception à « ne quitte jamais votre machine » : le test de débit
intégré à l'application mesure votre connexion vers l'infrastructure publique
de test de débit de Cloudflare, comme le fait n'importe quel test de débit
dans un navigateur. Cette requête ne transporte aucune donnée personnelle
au-delà de ce qu'implique déjà toute connexion Internet à Cloudflare.

## Open source

Le code source de Dishylink est public, vous pouvez donc vérifier vous-même
tout ce qui précède — consultez le code sur
[GitHub](https://github.com/DaveyHert/dishylink).

## Modifications

Si une future fonctionnalité modifie ce qui quitte votre machine, ce document
sera mis à jour avant la sortie de cette fonctionnalité, et toute
fonctionnalité de ce type nécessitera son propre consentement explicite.

## Contact

Questions sur cette politique : hello@dishylink.com
