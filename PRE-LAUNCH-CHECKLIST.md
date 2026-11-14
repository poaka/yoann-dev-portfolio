# PRE-LAUNCH-CHECKLIST

Dernière revue : 14 novembre 2026

## ✅ Conforme

- `README.md`, `SECURITY.md`, `.env.example`, `LICENSE` et `.gitignore` sont présents.
- Le code lit les quatre variables de contact documentées dans `.env.example`. Le modèle ne contient aucune valeur réelle; `.env` et `.env.*` sont ignorés, sauf `.env.example`.
- Les en-têtes de sécurité sont définis dans `vercel.json`.
- `robots.txt` autorise l’indexation et référence un sitemap; le sitemap contient l’accueil, neuf projets et deux articles.
- Le scan à motifs de secrets n’a trouvé aucune clé privée, aucun token connu et aucune affectation de secret à haute confiance dans les fichiers du projet ni dans l’unique commit Git existant. Le scan a exclu `node_modules/`, `dist/` et les métadonnées internes `.git/`.
- Le build Vite et le prérendu des pages ont réussi lors de la dernière vérification du code source.

## ⚠️ À corriger avant publication

- **Élevé — Fichiers `.agents/` déjà indexés.** Le dernier `git status --short` comptait 108 chemins ajoutés et incluait les consignes et compétences locales de `.agents/`. `.agents/` est maintenant dans `.gitignore`, mais les fichiers déjà indexés doivent être retirés de l’index avant le commit : `git restore --staged .agents`. Cette commande ne supprime pas les fichiers locaux.
- **Moyen — Domaine provisoire.** Remplacer `TON-DOMAINE.com` dans `index.html`, `src/shared/seo/seoPages.js`, `public/robots.txt`, `public/sitemap.xml` et ce README avant la mise en ligne; le domaine apparaît notamment dans canonical, Open Graph, Twitter et le sitemap.
- **Moyen — Licence à valider.** `LICENSE` contient actuellement un brouillon « Tous droits réservés ». MIT autorise la réutilisation, la modification et la redistribution, y compris commerciale, à condition de conserver les mentions de copyright et de licence; c’est pratique pour partager du code, mais accorde des permissions étendues. « Tous droits réservés » n’accorde pas ces permissions de réutilisation; c’est le choix prudent pour ce portfolio avec CV, photos et contenu personnel. [Résumé de MIT](https://choosealicense.com/licenses/mit/) · [Effet de l’absence de licence](https://choosealicense.com/no-permission/). Vérifier également que les contenus tiers gardent leurs propres licences.
- **Faible — Texte du manifeste.** `public/site.webmanifest` contient des `?` à la place d’accents dans son nom et sa description; corriger les chaînes avant publication.
- **Faible — Captures du README.** Les emplacements `docs/screenshots/home-desktop.png` et `home-mobile.png` sont documentés, mais les captures n’ont pas encore été ajoutées.
- **Moyen — Vérifications navigateur et liens.** Les largeurs demandées (320, 375, 768, 1024 et 1440 px) et le parcours clavier complet n’ont pas été testés dans un navigateur automatisé durant cette revue. LinkedIn, TikTok et les démos externes n’ont pas tous pu être chargés par l’outil de vérification; leur disponibilité reste à confirmer.

## Ce que je dois faire manuellement

1. Activer la **2FA** sur le compte GitHub.
2. Activer **Secret scanning** et **Dependabot alerts/security updates** dans les paramètres du dépôt, si disponibles pour le compte.
3. Si une clé ou un token a été publié par le passé, le **révoquer et le remplacer** auprès du service concerné. Le scan courant n’a rien détecté, mais il ne peut pas invalider une ancienne clé déjà exposée.
4. Retirer `.agents/` de l’index avec `git restore --staged .agents`, puis vérifier `git status --short` avant d’ajouter les fichiers voulus.
5. Choisir la licence, remplacer le domaine provisoire, corriger `site.webmanifest` et ajouter les captures d’écran.
6. Dans Vercel, associer le domaine et configurer les variables EmailJS **ou** l’URL de l’API de contact. Ne jamais mettre de secret serveur dans une variable `VITE_*`.
7. Vérifier le site sur les tailles mobiles et ordinateur, tester le clavier et les liens externes, puis vérifier les pages et en-têtes sur le domaine réel.
8. Créer la propriété du site dans **Google Search Console**, valider le domaine et soumettre `https://VOTRE-DOMAINE/sitemap.xml`.

## Commandes Git à exécuter soi-même

Le dépôt a déjà un commit antérieur et les changements apparaissent actuellement comme ajouts indexés. Vérifier et retirer `.agents/` avant de préparer le commit :

```bash
git status --short
git restore --staged .agents
git add -A
git status --short
git diff --cached --check
git diff --cached --stat
git diff --cached
```

Après vérification du contenu indexé et confirmation du choix de licence :

```bash
git commit -m "chore: prepare portfolio for launch"
git branch -M main
```

Si aucun remote `origin` n’est configuré, le définir avec l’URL réelle du dépôt, puis publier :

```bash
git remote add origin https://github.com/VOTRE-COMPTE/yoann-dev-portfolio.git
git push -u origin main
```

Si `origin` existe déjà, utiliser `git remote set-url origin https://github.com/VOTRE-COMPTE/yoann-dev-portfolio.git` au lieu de `git remote add`. Aucun commit ni push n’a été effectué pendant cette revue.
