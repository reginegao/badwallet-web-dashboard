# Rapport technique – BadWallet Web Dashboard

## 1. Présentation du projet
BadWallet Web Dashboard est une application Angular en Single Page Application (SPA) développée pour répondre au sujet de gestion de portefeuilles électroniques. L’application couvre deux grands espaces :

- l’espace client, avec dashboard, transfert, factures et historique ;
- l’espace agent, avec gestion des portefeuilles, recherche, dépôt et retrait.

## 2. Choix d’architecture
Le projet a été développé avec Angular 22 en utilisant des composants standalone, afin de respecter une approche moderne et modulable. L’architecture repose sur :

- des composants standalone pour chaque vue métier ;
- des services Angular pour centraliser les appels HTTP ;
- un store de state basé sur les Signals pour le solde ;
- des formulaires réactifs pour les interactions complexes ;
- des pipes personnalisés pour le formatage monétaire et téléphonique ;
- des toasts et un intercepteur HTTP pour l’expérience utilisateur et la gestion des erreurs.

## 3. Fonctionnalités implémentées
### Espace client
- Dashboard avec affichage du solde et raccourcis
- Transfert d’argent avec validation du numéro destinataire
- Consultation et paiement des factures
- Historique des transactions avec filtres par date et type

### Espace agent
- Liste paginée des portefeuilles
- Création du portefeuille
- Recherche d’un portefeuille par téléphone
- Dépôt et retrait

## 4. Difficultés rencontrées
- problème de démarrage Angular lié à Zone.js et à des versions de dépendances incohérentes ;
- adaptation aux composants standalone avec Angular 22 ;
- intégration d’un graphique simple dans le dashboard sans casser la structure existante.

## 5. Résultats obtenus
Le projet compile et s’exécute correctement avec Angular. L’interface est fonctionnelle et couvre les principales exigences du sujet pédagogique.
