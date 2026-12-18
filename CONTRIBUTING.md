# Contribuer

Ce dépôt est mon portfolio personnel. Les signalements de lien cassé, de faute ou d'affichage incorrect sont bienvenus.

## Signaler un problème

Ouvre une issue avec le modèle **Anomalie** : la page concernée, ce que tu attendais, ce que tu as vu (navigateur et taille d'écran si c'est un affichage).

## Proposer une modification

1. Crée une branche à partir de `main`.
2. Modifie le contenu dans `src/data.mjs`, le style dans `assets/css/site.css`.
3. Régénère les pages et lance le contrôle :

   ```powershell
   node src/build.mjs
   node scripts/verifier.mjs
   ```

4. Ouvre une pull request qui explique le pourquoi du changement.

## Règles

- Aucune ressource externe (CDN, police distante, mesure d'audience).
- Aucune donnée personnelle de tiers, aucun secret.
- Tout chiffre d'une fiche projet vient du dépôt du projet concerné.
