# TP 2 — Connexion, inscription et dashboard

Projet réalisé en HTML5, CSS3, JavaScript et Chart.js conformément au sujet du TP 2.

## Structure

- `login.html` : formulaire de connexion
- `register.html` : formulaire d'inscription
- `dashboard.html` : tableau de bord responsive
- `css/style.css` : styles communs et responsive
- `js/validation.js` : validation des deux formulaires
- `js/dashboard.js` : graphiques Chart.js

## Lancer le projet

Ouvrir le dossier dans Visual Studio Code, installer/activer l'extension **Live Server**, puis faire un clic droit sur `login.html` et choisir **Open with Live Server**.

Une connexion Internet est nécessaire pour charger les polices Google Fonts et la bibliothèque Chart.js depuis leurs CDN.

## Tests à effectuer avant le rendu

1. Sur `login.html`, essayer un e-mail incorrect et un mot de passe vide.
2. Sur `register.html`, tester un nom trop court, un e-mail invalide, un mot de passe de moins de 8 caractères/sans chiffre et une confirmation différente.
3. Faire un envoi valide pour accéder au dashboard.
4. Tester le dashboard à 375 px, 768 px et 1280 px.
5. Vérifier les trois pages avec le validateur W3C et la console du navigateur.

## Publication GitHub

Créer un dépôt **public** nommé `tp2-dashboard`, puis exécuter dans le terminal depuis ce dossier :

```bash
git init
git add .
git commit -m "Initialise le projet du dashboard"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/tp2-dashboard.git
git push -u origin main

git add .
git commit -m "Ajoute les formulaires de connexion et inscription"
git push

git add .
git commit -m "Valide les formulaires en JavaScript"
git push

git add .
git commit -m "Construit le dashboard responsive avec Chart.js"
git push

git add .
git commit -m "Finalise le responsive et la qualité du projet"
git push
```

Remplacer `VOTRE-COMPTE` par votre identifiant GitHub. Le lien GitHub public doit ensuite être remis à l'enseignant : le ZIP seul ne remplace pas le dépôt demandé dans le sujet.

## Limites pédagogiques

Il s'agit d'une interface front-end de démonstration : aucun serveur, aucune base de données et aucune authentification réelle ne sont configurés. Les données du tableau de bord sont statiques, comme demandé dans le sujet.
