# DANANN — reproduction HTML / CSS

Deux pages réalisées à partir des captures fournies : l’accueil et la présentation des bières. Les textes, visuels et polices ont été repris du site Danann visible dans les captures, consulté le 14 décembre 2026. La barre d’administration WordPress ne fait pas partie de cette reproduction.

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

Le HTML contient directement le contenu des pages. L’en-tête et le pied de page sont présents dans chacun des deux fichiers : en cas de modification commune, modifier les deux. Les petites corrections rédactionnelles incluent « aiguilles de pin ».

## Ressources et liens

Les images et les polices sont locales, ce qui permet d’afficher les pages sans connexion. La carte Google Maps, la lecture YouTube et les liens externes nécessitent Internet. La carte est chargée par une iframe ; pour une mise en ligne publique, adapter le chargement des services tiers à la gestion des consentements retenue.

Les pages non reproduites (boutique, événements, articles et pages légales) renvoient vers le site d’origine. Le contact propose un appel ou un courriel ; il n’y a pas de formulaire ni de traitement serveur. Les quatre pastilles de réseaux sociaux reprennent uniquement l’apparence de la maquette : ajouter les URL des comptes pour les transformer en liens.

Les profils aromatiques sont les images d’origine : pour modifier leurs textes et jauges, remplacer les fichiers `profil-*.png` ou les reconstruire en HTML. Les informations produit sont reprises du site source et restent modifiables dans le HTML.

Les captures sont de faible définition (environ 460 px de large) : cette reproduction respecte leur composition, avec des espacements ajustés et une version mobile conçue pour ce projet. Aucun site existant n’a été modifié.

## Vérifications

Les deux documents HTML ont été analysés sans erreur, leurs identifiants et références locales ont été contrôlés, et la syntaxe du JavaScript ainsi que le formatage du CSS ont été validés. Le navigateur de vérification ne pouvant pas être lancé dans cet environnement, le rendu visuel et les interactions sont à contrôler à l’ouverture du projet.
