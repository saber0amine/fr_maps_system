# FR Maps System — Front mobile

Application Expo Router pour le projet de gestion de lieux favoris.

## Lancer

```bash
npm install
npx expo start
```

## Backend

Configure l'URL du backend dans l'écran **Réglages**.

Exemples :

- Android Emulator : `http://10.0.2.2:8080`
- iOS Simulator / Web : `http://localhost:8080`

## Fonctionnalités intégrées

- Authentification register / login
- Dashboard des lieux
- Carte OpenStreetMap avec `react-native-maps`
- Collections par tag
- Gestion des tokens ACL
- Ajout de sources externes
- Agrégation des lieux partagés
- Écran réglages avec persistance locale

## Remarque

Le front inclut déjà le formulaire de création de lieu via `POST /api/places`, mais si le contrôleur n'est pas encore branché côté backend, l'écran te le signalera.
>>>>>>> 6598903 (version1 de front)
