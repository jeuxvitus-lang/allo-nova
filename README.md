# Allô Nova — paiement réel avec Stripe

Dossier prêt à héberger. Il contient le serveur Node et le site complet.

## Ce qu'il contient
- `server.js` : le serveur. Il crée les sessions de paiement avec votre clé secrète.
- `public/index.html` : le site complet (assistant Léa, avis, pack Entreprise).
- `public/success.html` et `public/cancel.html` : les pages après paiement.
- `.env.example` : le modèle de configuration.
- `package.json` : les dépendances.

## Pourquoi un serveur est obligatoire
La clé secrète Stripe ne doit jamais figurer dans une page. Le navigateur envoie
seulement le nom de l'offre ; le serveur, lui, connaît les prix et parle à Stripe.

## Mise en ligne sur Render (gratuit)
1. Créez un compte sur render.com.
2. Poussez ce dossier sur GitHub (ou utilisez « Deploy from a public Git repo »).
3. Sur Render : New > Web Service, choisissez le dépôt.
   - Build Command : `npm install`
   - Start Command : `npm start`
4. Dans Environment, ajoutez deux variables :
   - `STRIPE_SECRET_KEY` = votre clé `sk_test_...`
   - `BASE_URL` = l'adresse Render de votre site, par ex. `https://allo-nova.onrender.com`
5. Déployez. Render vous donne une adresse en https.

## Après le déploiement
- Ouvrez l'adresse Render : le site s'affiche.
- Cliquez sur « Choisir Pro » : vous êtes redirigé vers la vraie page Stripe.
- Payez avec la carte de test `4242 4242 4242 4242`, une date future, un CVC au choix.
- Aucun débit réel en mode `sk_test_`.

## PayPal et Apple Pay
Ils n'apparaissent pas dans notre page : c'est Stripe qui les affiche, sur sa page.
- **PayPal** : activez-le dans Dashboard Stripe > Paramètres > Moyens de paiement.
- **Apple Pay** : s'affiche sur Safari ou un appareil Apple avec une carte enregistrée.
  En production, enregistrez votre domaine dans Dashboard > Moyens de paiement > Apple Pay.
- Le site doit être en https pour Apple Pay. Render le fournit.

## Pour encaisser vraiment
Remplacez `sk_test_` par `sk_live_` dans les variables d'environnement de Render,
après avoir activé votre compte Stripe.

## Sécurité
Ne publiez jamais la clé secrète : ni sur GitHub, ni dans un fichier du site.
