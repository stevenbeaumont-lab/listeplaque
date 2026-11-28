# ParcLive — déploiement GitHub Pages + Supabase

## 1. Base de données Supabase

Si ce n'est pas déjà fait : dans votre projet Supabase → **SQL Editor** → New query, collez et exécutez :

```sql
create table parclive_data (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table parclive_data enable row level security;

create policy "Allow anon read/write"
on parclive_data
for all
using (true)
with check (true);
```

## 2. Fichiers à mettre dans le dépôt GitHub

Deux fichiers, à placer **à la racine** du dépôt (pas dans un sous-dossier) :

- `index.html`
- `app.jsx`

Sur GitHub : ouvrez votre dépôt → bouton **Add file → Upload files** → glissez les deux fichiers → **Commit changes**.

## 3. Activer GitHub Pages

Dans le dépôt : **Settings → Pages** (menu de gauche) →
- **Source** : "Deploy from a branch"
- **Branch** : `main` (ou `master`), dossier `/ (root)`
- **Save**

GitHub affiche alors une adresse du type :
`https://stevenbeaumont-lab.github.io/NOM-DU-DEPOT/`

Ça peut prendre 1 à 2 minutes après le premier déploiement.

## 4. Tester

Ouvrez l'adresse ci-dessus, entrez le code **Legrand27**, importez vos deux fichiers Excel comme d'habitude.

## Comment ça marche techniquement

- `index.html` charge React, Tailwind et les autres librairies depuis un CDN (jsDelivr).
- `app.jsx` est **compilé une seule fois à chaque déploiement** (`build.mjs`, esbuild, lancé automatiquement par GitHub Actions à chaque push sur `main`) : les navigateurs reçoivent un fichier déjà prêt (`dist/app.<hash>.js`) au lieu de compiler le code à chaque ouverture. Pour tester en local : `npm install && npm run build`.
- **Design** : le thème (couleurs, typographie Inter auto-hébergée, rayons, ombres) est défini dans `tailwind.config.cjs` et `styles.src.css`. Tailwind est compilé au déploiement (plus de script CDN à l'exécution). `index.html` est un modèle : le site publié est le dossier `dist/` produit par `npm run build`.
- Les écritures sur les données partagées sont **protégées contre les écrasements** : chaque sauvegarde vérifie que personne n'a modifié la donnée entre-temps, sinon elle relit et recommence sur la version la plus récente (`sPatch` dans `app.jsx`).
- `sql/parclive_history.sql` (à lancer une fois dans Supabase) active l'historique des versions : écran Réglages > Général > « Restaurer une version ».
- Les données partagées (imports, réservations, accidentés) passent maintenant par **Supabase** au lieu du système propre à Claude — c'est ce qui permet à toute l'équipe de voir les mêmes données en temps réel, peu importe qui ouvre le lien.
- Le thème (clair/sombre), le nom du vendeur et le déverrouillage du code d'accès restent en local sur chaque navigateur (`localStorage`) — pas besoin de les partager.

## Rapports RDV (bêta)

Onglet « Rapports RDV » : l'administrateur (Steven) crée les rendez-vous clients, chaque vendeur ne voit que les siens et remplit le suivi (Honoré / Absent / Vendu / Perdu, relance, motif de perte, dossier).
Exécuter **une fois** `sql/rdv.sql` dans Supabase > SQL Editor (relançable sans risque). Il crée les tables protégées (RLS), l'historique des modifications, la corbeille (30 jours) et la purge à 24 mois.
Les vendeurs s'ajoutent ensuite depuis l'onglet, section « Gestion » (le vendeur doit avoir son email renseigné dans Réglages et s'être connecté une fois).

## Sécurité — à lire

- Le code **Legrand27** et la clé Supabase sont visibles dans le code source de la page (n'importe qui peut les lire via les outils de développement du navigateur). Ça filtre les visiteurs occasionnels, pas un accès malveillant déterminé.
- La règle Supabase créée ci-dessus autorise **n'importe qui possédant la clé publique** à lire/écrire dans la table `parclive_data`. C'est cohérent avec le niveau de protection actuel (le code d'accès), mais si vous voulez une vraie sécurité plus tard, il faudra une authentification réelle côté Supabase (email/mot de passe par vendeur) — je peux vous accompagner sur cette évolution si besoin.
# rebuild trigger 1783007722
<!-- retry 1783020136 -->
<!-- retry2 1783020289 -->
<!-- retry 1783021481 -->
<!-- retry 1783061344 -->
<!-- retry2 1783061403 -->
<!-- retry 1783066872 -->
<!-- retry 1783068803 -->
<!-- retry 1783071910 -->
<!-- retry 1783074314 -->
<!-- retry 1783074537 -->
<!-- retry2 1783074597 -->
<!-- retry 1783085316 -->
<!-- retry2 1783085381 -->
<!-- retry3 1783085446 -->
<!-- retry 1783085906 -->
<!-- retry2 1783085969 -->
<!-- retry 1783087690 -->
<!-- retry 1783091318 -->
<!-- retry 1783194223 -->
<!-- retry 1783237299 -->
<!-- retry 1783328275 -->

Suivi complet : un client revenu plusieurs fois forme une **affaire** (RDV n°1, n°2…) ; le vendeur (ou l'administrateur) planifie « la suite » d'un rendez-vous honoré/absent. Vue **Pipeline** (Planifié → À saisir → En cours → À relancer → Vendu / Perdu), journal de contact (appel, SMS, e-mail, visite, note), **planning** des vendeurs (jours de repos + absences, section Gestion) : alerte à la création, relances reportées au premier jour de présence. Le sélecteur de vendeur se filtre aux premières lettres. Ré-exécuter `sql/rdv.sql` pour ces tables (relançable).

## Retour à l'ancien design

Le design précédent (avant la refonte de novembre 2026) reste servi tel quel sous `/ancien/` (dossier `ancien/`, copié dans `dist/` par `build.mjs`). Il partage les mêmes données et la même session.
Pour revenir au code d'avant la refonte : commit `f11b604`.
