# Phoenicia Pizzeria

Site vitrine trilingue d’une pizzeria lilloise, réalisé avec le blueprint ZA’ATAR. Les pages sont rendues en HTML statique. JavaScript gère l’état d’ouverture, le plan, la navigation mobile et les photos.

```sh
npm run build
npm run check
npm start
```

Le serveur d’aperçu écoute sur le port 3000. Les pages françaises sont à `/` et `/carte`. Les infos pratiques (plan, horaires, itinéraire) sont en bas de l’accueil, à l’ancre `#infos`. L’anglais et l’arabe se trouvent sous `/en` et `/ar`. Un lien comme `/carte?cat=libanais` ouvre directement la catégorie.

Les coordonnées et horaires sont dans `src/business.mjs`, les textes dans `src/copy.mjs`. Les sources et points à confirmer se trouvent dans `docs/`.

## La carte

La carte est dans `content/carte.json`. Le restaurateur la modifie dans Locabey Editor, https://editor.locabey.com (dépôt `HadyCloud/locabey-editor`) : chaque publication est un commit de ce fichier et de `public/carte-photos/`, rien d’autre. On peut aussi le modifier à la main (prix en centimes), l’éditeur repart toujours de la version GitHub.

`src/carte.mjs` lit ce fichier et arrête la construction s’il n’est pas valide. Le site en ligne reste alors comme il est.

## Mise en ligne

`wrangler.jsonc` donne à Cloudflare le nom du Worker et le répertoire à publier. Chaque commit sur `main` met le site à jour ; les autres branches ont un aperçu, dont l’adresse s’affiche dans la pull request.

Pour Cloudflare, définir le domaine public avec `SITE_URL=https://votre-domaine.fr npm run build` et publier le répertoire `dist/` comme site statique. Le fichier `404.html` doit être servi pour les routes absentes avec un statut 404. La construction sans `SITE_URL` est destinée à l’aperçu et désactive l’indexation. Vérifier les points ouverts dans les documents avant publication.
