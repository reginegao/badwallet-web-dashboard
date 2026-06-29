# BadWallet Web Dashboard

BadWallet Web Dashboard est une Single Page Application Angular développée pour répondre au sujet de gestion de portefeuilles électroniques. Elle couvre à la fois l’espace client et l’espace agent, conformément au cahier des charges.

## Fonctionnalités principales
- Dashboard client avec affichage du solde et raccourcis vers les principales actions
- Transfert d’argent avec formulaire réactif et validation du numéro destinataire
- Paiement de factures avec filtre par fournisseur et sélection multiple
- Historique des transactions avec filtres par date et type
- Espace agent pour lister, rechercher, créer, déposer et retirer des fonds

## Architecture respectée
- Angular 22 avec composants standalone
- Services Angular pour centraliser les appels HTTP
- Reactive Forms pour les formulaires métier
- Pipes personnalisés pour le formatage XOF et du téléphone
- Signals pour la gestion réactive du solde
- Intercepteur HTTP et toasts pour la gestion des erreurs utilisateur

## Stack technique
- Angular 22
- RxJS
- HttpClient
- Reactive Forms
- Signals
- ng2-charts
- ngx-toastr

## Démarrage
```bash
npm install
npm start
```

Puis ouvrir : http://localhost:4200/

## Build
```bash
npm run build
```

## Documentation
- Rapport technique : [RAPPORT_TECHNIQUE.md](RAPPORT_TECHNIQUE.md)

