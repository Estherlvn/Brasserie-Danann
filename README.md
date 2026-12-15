# DANANN — reproduction HTML / CSS

## Ouvrir le projet

Décompresser l’archive en conservant tous les dossiers, puis ouvrir `index.html` dans un navigateur. Aucun framework, aucune installation et aucune compilation ne sont nécessaires. Pour travailler dans VS Code, ouvrir le dossier `danann` et utiliser éventuellement Live Server.

## Organisation

- `index.html` : page d’accueil.
- `nos-bieres.html` : gamme et fiches Morrigan, Brigid et Lugh.
- `style.css` : charte, composants, mises en page et adaptation mobile.
- `script.js` : menu mobile et chargement du lecteur vidéo au clic.
- `assets/images/` : images originales téléchargées pour cette reproduction.
- `assets/fonts/` : polices Qanect et Averia Libre, chargées localement.
- `assets/sources.json` : provenance des ressources.

## Modifier la présentation

Les couleurs et la largeur du contenu se règlent dans `:root`, au début du CSS. Les sections sont nommées : `.home-hero`, `.legend`, `.concept`, `.home-beers`, `.producers`, `.journal`, `.contact`, `.range`, `.beer-detail`, `.professionals` et `.site-footer`.

Les styles pour tablettes commencent à 1100 px, ceux pour mobiles à 900 px. Le menu mobile utilise un bouton accessible avec `aria-expanded`. Les liens « Voir plus » descendent jusqu’à la fiche correspondante.

Le HTML contient directement le contenu des pages. L’en-tête et le pied de page sont présents dans chacun des deux fichiers : en cas de modification commune, modifier les deux.

## Ressources et liens

Les profils aromatiques sont les images d’origine : pour modifier leurs textes et jauges, remplacer les fichiers `profil-*.png` ou les reconstruire en HTML. Les informations produit sont reprises du site source et restent modifiables dans le HTML.
