# Site Mercedes-Benz (projet web)

## Lancer le site
- Ouvrir `index.html` dans le navigateur, **ou**
- `npm install` puis `npm run dev` (live-server).

## Organisation
```
index.html              Page d'accueil
pages/                  Toutes les autres pages
  vehicules.html        Nos véhicules
  electrique.html       Modèles électriques
  achat.html            Formulaire de commande
  compte.html           Connexion
  inscription.html      Inscription
  amg.html              Univers Mercedes-AMG
  maybach.html          Univers Mercedes-Maybach
  mentions-legales.html Conditions / mentions / confidentialité
assets/
  css/                  Une feuille de style par page
  js/formulaires.js     Confirmation des formulaires (newsletter, commande, compte)
  images/<page>/        Images classées par page
  videos/               Vidéos
docs/                   Rapport des modifications (PDF)
_archives/              Anciens fichiers non utilisés (peut être supprimé)
```

## Règles pour garder le projet propre
- Noms de fichiers en minuscules, sans espaces ni accents (ex. `classe-e.jpg`).
- Depuis `index.html` : chemins `assets/...` et `pages/...`.
- Depuis une page de `pages/` : chemins `../assets/...`, `../index.html`, et `autre-page.html` pour une page voisine.
