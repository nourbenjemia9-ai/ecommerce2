# E-Commerce — Mini-projet DevOps (Docker Compose)

Application web e-commerce conteneurisée avec Docker Compose.

| Composant | Technologie | Port |
|---|---|---|
| Frontend | React 18 (servi par Nginx) | http://localhost:3000 |
| Backend | Spring Boot 2.7 (Java 11) + JWT, API REST (CRUD) | http://localhost:5050/api/products |
| Base de données | PostgreSQL 16 (volume `pgdata`) | interne (`db:5432`) |
| Monitoring | Prometheus | http://localhost:9090 |
| Supervision | Grafana (dashboard pré-chargé) | http://localhost:3001 |

## Architecture

```
Navigateur ──► frontend (Nginx :80→3000) ──(requêtes HTTP depuis le navigateur)──► backend (:5050/api)
                                                                                      │
                                                  Prometheus ──scrape /api/actuator/prometheus
                                                      │                               │
                                                   Grafana                         db (PostgreSQL)
        (tous les conteneurs sont sur le réseau Docker « ecommerce-net »)
```

## Lancer l'application (une seule commande)

Prérequis : Docker Desktop démarré (intégration WSL2 activée pour la distribution Ubuntu), projet cloné **dans le système de fichiers WSL** (ex. `~/ecommerce2`).

```bash
docker compose up -d --build
```

La première fois, le build prend quelques minutes (Maven + npm). Ensuite :

- Application : http://localhost:3000
- Comptes de démonstration : `admin / admin123` et `user / user123`
- API (test rapide) : http://localhost:5050/api/products
- Métriques brutes : http://localhost:5050/api/actuator/prometheus
- Prometheus : http://localhost:9090 (Status → Targets : `ecommerce-backend` doit être UP)
- Grafana : http://localhost:3001 (`admin / admin`) → dossier « E-Commerce - Backend Spring Boot »

Les variables (mots de passe, secret JWT…) ont des valeurs par défaut ; pour les changer : `cp .env.example .env`.

## Commandes de vérification (démo)

```bash
docker compose ps                          # état des 5 conteneurs
docker compose logs -f backend             # logs du backend
docker network ls && docker network inspect ecommerce_ecommerce-net
docker volume ls                           # pgdata, prometheus-data, grafana-data
docker exec -it ecommerce-db psql -U postgres -d ecommerce_db -c "\dt"      # tables créées
docker exec -it ecommerce-db psql -U postgres -d ecommerce_db -c "SELECT id, name, price FROM products LIMIT 5;"
curl -s http://localhost:5050/api/products | head -c 300
curl -s http://localhost:5050/api/actuator/health
```

Test de persistance : `docker compose down` puis `docker compose up -d` → les données restent (volume `pgdata`). `docker compose down -v` supprime aussi les volumes.

## Backend : changements pour Docker / PostgreSQL

- Driver MySQL remplacé par **PostgreSQL** (`pom.xml`, `application.properties`) ; Hibernate crée les tables (`ddl-auto=update`) et `DataInitializer` insère les données de départ.
- Configuration par variables d'environnement (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`…), avec valeurs par défaut pour le lancement local.
- **Spring Boot Actuator + Micrometer** ajoutés pour exposer `/api/actuator/prometheus` (autorisé dans `SecurityConfig`).

## CI/CD (bonus) — GitHub Actions

Fichier : `.github/workflows/ci.yml` — build Maven, build React, puis construction des images Docker et publication sur Docker Hub (uniquement sur `main`).
Secrets à créer dans GitHub (Settings → Secrets and variables → Actions) : `DOCKERHUB_USERNAME` et `DOCKERHUB_TOKEN`.

## Workflow Git (branches + Pull Requests)

```bash
git checkout -b feature/docker-compose
git add . && git commit -m "feat: dockerisation avec Docker Compose"
git push -u origin feature/docker-compose
# puis ouvrir une Pull Request sur GitHub et la fusionner dans main
git checkout main && git pull
```

## Dépannage

- **« Cannot connect to the Docker daemon / error during connect »** : Docker Desktop n'est pas démarré, ou l'intégration WSL n'est pas activée (Docker Desktop → Settings → Resources → WSL integration → cocher Ubuntu).
- **Port déjà utilisé** (3000, 5050, 9090, 3001) : arrêter le programme qui l'utilise (ex. ancien `npm start` ou Spring Boot lancé à la main) ou changer le port à gauche dans `docker-compose.yml`.
- **Le frontend n'atteint pas l'API** : l'URL de l'API est fixée au build ; après modification de `REACT_APP_API_BASE_URL`, refaire `docker compose up -d --build frontend`.
- **Backend redémarre en boucle** : `docker compose logs backend` (souvent un mauvais mot de passe DB si `.env` a changé après le premier lancement → `docker compose down -v`).
- Anciens documents (MySQL/XAMPP) conservés dans `docs/legacy-mysql/`.

## Auteur
Projet réalisé par Nour Ben Jemia (travail individuel).
