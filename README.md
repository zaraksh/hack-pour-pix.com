# Pix.fr Cheat (Safe Mode) v1.3

[![Version](https://img.shields.io/badge/v1.3-stable-brightgreen)](https://github.com/)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-5.5.1+-orange.svg)](https://www.tampermonkey.net/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Browser-lightgrey.svg)](https://www.tampermonkey.net/)

Le userscript Tampermonkey de référence pour naviguer sur `app.pix.fr` sans interruption visuelle. Conçu pour les utilisateurs exigeants qui veulent consulter d'autres onglets en toute discrétion, sans déclencher les alertes liées à la perte de focus.

---

## Présentation

**Pix.fr Cheat (Safe Mode)** est un userscript léger et performant qui s'exécute à l'événement `document-idle` avec `@grant none`. Il applique une série de hooks avancés en phase de capture pour neutraliser les détections côté client liées au changement d'onglet et à la perte de focus sur `app.pix.fr`.

### Fonctionnalités principales

| Hook | Comportement |
|------|--------------|
| **`blur` (window)** | Intercepte la perte de focus de la fenêtre via `stopImmediatePropagation()` |
| **`visibilitychange` (document)** | Filtre les transitions hors de l'état `visible` pour masquer le changement d'onglet |
| **`mouseleave`** | Stoppe uniquement les sorties vers l'extérieur de la page (`relatedTarget === null` ou `documentElement`) |
| **`MutationObserver`** | Surveille `document.body` et masque automatiquement `[data-test="alert-message-focused-out-of-window"]` (`display: none`, `aria-hidden="true"`) |

---

## Installation rapide

1. **Installez Tampermonkey**  
   Ajoutez l'extension **Tampermonkey** (v5.5.1 ou supérieure) à votre navigateur.

2. **Autorisez les scripts utilisateur**  
   Allez dans *Gérer les extensions* → *Détails* sur Tampermonkey, puis cochez **Autoriser les scripts utilisateur**.

3. **Créez le script**  
   Ouvrez le tableau de bord Tampermonkey, cliquez sur **Créer un nouveau script**, puis collez le code du userscript.

4. **Configurez la cible**  
   Définissez la portée sur `[https://app.pix.fr/](https://app.pix.fr/)/*`.

5. **Enregistrez et activez**  
   Appuyez sur `Ctrl+S` / `Cmd+S` pour enregistrer, puis vérifiez que le script est activé.

6. **Vérifiez le fonctionnement**  
   Ouvrez ou rechargez `app.pix.fr` et contrôlez la console du navigateur : le message `[Tampermonkey] Anti-cheat patch active` confirme que le script est opérationnel.

---

## Utilisation

Une fois installé et activé, le script fonctionne en arrière-plan sans intervention supplémentaire. Vous pouvez changer d'onglet ou perdre le focus de la fenêtre sans déclencher d'alerte visuelle sur `app.pix.fr`.

---

## Auteurs

- **Zaraksh**
- **LeRoiDuMonde**

---

## Licence

Copyright (c) 2026 Zaraksh, LeRoiDuMonde. Tous droits réservés.

Utilisation personnelle autorisée, mais la republication, la redistribution, la modification publique ou la revente sont interdites sans accord écrit.

---

*Développé avec soin pour une expérience utilisateur fluide et ininterrompue.*
