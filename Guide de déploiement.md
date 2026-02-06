# Déploiement sur Netlify

## Méthode 1 : Drag & Drop (plus simple)

1. Aller sur https://app.netlify.com
2. Se connecter (GitHub, GitLab, ou email)
3. Cliquer "Add new site" → "Deploy manually"
4. Glisser-déposer le dossier du projet
5. Attendre le déploiement
6. Récupérer l'URL (ex: camayenne-abc123.netlify.app)

---

## Méthode 2 : Via GitHub (recommandé)

### Étape 1 : Créer le repository GitHub

1. Aller sur https://github.com/new
2. Nom : "camayenne-pwa"
3. Public ou Private
4. Créer

### Étape 2 : Pusher le code

```bash
cd camayenne-pwa
git init
git add .
git commit -m "Initial commit - PWA Camayenne"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/camayenne-pwa.git
git push -u origin main