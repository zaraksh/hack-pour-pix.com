# hack-pour-pix.com (v1.3)

# Pix.fr Anti-Cheat Patch (Safe Mode)

Userscript Tampermonkey (v1.3) conçu pour neutraliser les détections côté client liées au changement d'onglet ou à la perte de focus sur `app.pix.fr`, afin de pouvoir consulter d'autres pages sans déclencher immédiatement l'alerte visuelle.

**Auteurs :** Zaraksh et LeRoiDuMonde

## Fonctionnement annoncé

Le script s'exécute à `document-idle` avec `@grant none` et applique plusieurs hooks en phase de capture :

* **Blocage de `blur` (`window`) :** intercepte la perte de focus de la fenêtre via `stopImmediatePropagation()`.
* **Blocage de `visibilitychange` (`document`) :** filtre les passages hors de l'état `visible` pour masquer le changement d'onglet.
* **Blocage ciblé de `mouseleave` :** stoppe uniquement les sorties vers l'extérieur de la page (`relatedTarget === null` ou `documentElement`).
* **Masquage DOM (`MutationObserver`) :** surveille `document.body` pour masquer `[data-test="alert-message-focused-out-of-window"]` (`display: none` et `aria-hidden="true"`).

## Installation et utilisation

1. Installer l'extension **Tampermonkey** (ex. v5.5.1) dans le navigateur.
2. Aller dans **Gérer les extensions**, ouvrir **Détails** sur Tampermonkey, puis cocher **Autoriser les scripts utilisateur**.
3. Ouvrir le tableau de bord Tampermonkey puis cliquer sur **Créer un nouveau script**.
4. Coller le code du userscript ciblant `[https://app.pix.fr/](https://app.pix.fr/)*`.
5. Enregistrer (`Ctrl+S` / `Cmd+S`) et vérifier que le script est activé.
6. Ouvrir ou recharger `app.pix.fr` et vérifier dans la console les logs `[Tampermonkey] Anti-cheat patch active`.

## Limites et configuration

* Portée limitée au navigateur (aucune action sur le suivi ou la validation côté serveur).
