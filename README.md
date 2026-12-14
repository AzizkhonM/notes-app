# notes-app

Practice app for S4: a list of notes (add, edit, delete) with Laravel 13, Inertia + React, PostgreSQL 16 in Docker and Pest.

## Run it locally

Requirements: Git, PHP 8.3+, Composer, Node.js 24, Docker Desktop.

```bash
git clone https://github.com/AzizkhonM/notes-app.git
cd notes-app
composer install
npm install
cp .env.example .env
php artisan key:generate
docker compose up -d
php artisan migrate
composer run dev
```

On Windows (cmd), use `copy .env.example .env` instead of `cp`.

Register an account, then open http://localhost:8000/notes.

## Tests

```bash
npm run build
php artisan test
```