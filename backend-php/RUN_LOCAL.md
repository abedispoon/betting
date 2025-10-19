# Local API run instructions

- Prérequis: PHP CLI et MySQL (XAMPP sur Windows simplifie l'installation).

- Créer la base et les tables:

```powershell
# depuis la racine du projet
mysql -u root -p < backend-php/db/init.sql
```

- Lancer le seeder pour insérer des données d'exemple:

```powershell
php backend-php/db/seed.php
```

- Démarrer le serveur PHP intégré (serveur d'API):

```powershell
# depuis la racine du projet
php -S 127.0.0.1:8000 -t backend-php/api
```

- Créer un fichier `.env` (déjà ajouté) contenant:

```text
VITE_USE_REAL_API=true
VITE_FOOTBALL_DATA_API_KEY=
```

- Redémarrer le serveur front-end:

```powershell
npm run dev
# ouvrir http://localhost:8081/ (ou le port indiqué par Vite)
```

- Tester: connectez-vous via la page `/login` en utilisant un utilisateur seedé (mot de passe `pass123`) ou via `backend-php/seeded_users.json`.

Remarques:

- Si `php` n'est pas disponible, installez XAMPP ou PHP CLI et ajoutez-le au PATH.
- En cas d'erreur CSP/CORS, vérifiez les entêtes renvoyés par le serveur PHP et lancez le frontend sur l'origine attendue.
