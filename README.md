# Movie Streaming Platform

A production-ready, full-stack movie streaming platform scaffold.

**Backend:** Django 5 + DRF + PostgreSQL + JWT + Celery + Redis + Channels
**Frontend:** React + Vite + Redux Toolkit + Material UI + Axios

This repository currently contains the **project setup / skeleton only** —
folder structure, configuration, Docker orchestration, and empty modules
ready to be built out feature by feature (auth, movies, chat, reviews, etc.).

---

## Project Structure

```
movie-streaming-platform/
├── backend/
│   ├── apps/
│   │   ├── authentication/   # registration, login, JWT, Google OAuth, email verification
│   │   ├── users/            # custom User model, profile, avatar
│   │   ├── movies/           # movies, actors, directors, production companies
│   │   ├── genres/           # genres, categories, languages, countries
│   │   ├── reviews/          # ratings & reviews
│   │   ├── comments/         # comments & replies
│   │   ├── watchlist/        # watch history, continue watching, bookmarks
│   │   ├── favorites/        # favorites & watch later
│   │   ├── chat/             # real-time chat (Django Channels)
│   │   ├── notifications/    # in-app + email notifications
│   │   ├── common/           # shared base models, pagination, permissions, exceptions
│   │   └── core/             # health check, cross-cutting utilities
│   ├── config/
│   │   ├── settings/         # base.py, dev.py, prod.py, test.py
│   │   ├── urls.py
│   │   ├── asgi.py / wsgi.py
│   │   ├── routing.py        # WebSocket routes
│   │   └── celery.py
│   ├── requirements/         # base.txt, dev.txt, prod.txt
│   ├── manage.py
│   ├── Dockerfile
│   ├── pyproject.toml        # black + isort + pytest config
│   └── .flake8
│
├── frontend/
│   ├── src/
│   │   ├── api/              # axios client with JWT auto-refresh interceptor
│   │   ├── app/              # App.jsx root component
│   │   ├── features/         # redux slices per domain (auth, movies, chat, notifications)
│   │   ├── pages/            # one component per route (21 pages scaffolded)
│   │   ├── routes/           # AppRoutes + ProtectedRoute
│   │   ├── store/            # Redux store config
│   │   ├── components/       # common/ and layout/ shared components
│   │   └── styles/           # MUI theme (light/dark mode ready)
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
│
├── docker-compose.yml         # db, redis, backend, celery_worker, celery_beat, frontend
└── .gitignore
```

---

## Getting Started

### 1. Configure environment variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` and fill in real values for `SECRET_KEY`, email
credentials, and Google OAuth client ID/secret when you build those modules.

### 2. Run with Docker Compose (recommended)

```bash
docker compose up --build
```

This starts:

| Service         | URL                              |
|-----------------|-----------------------------------|
| Backend API     | http://localhost:8000/api/v1/     |
| Swagger docs    | http://localhost:8000/api/docs/   |
| Health check    | http://localhost:8000/api/v1/core/health/ |
| Frontend        | http://localhost:5173              |
| PostgreSQL      | localhost:5432                     |
| Redis           | localhost:6379                     |

The first run automatically applies migrations (currently just Django's
built-in ones, since no domain models have been added yet).

### 3. Create a superuser

```bash
docker compose exec backend python manage.py createsuperuser
```

### 4. Run without Docker (local Python/Node)

**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements/dev.txt
python manage.py migrate
python manage.py runserver
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## Tooling

```bash
# Formatting & linting (backend)
cd backend
black .
isort .
flake8 .

# Tests (backend)
pytest
```

---

## What's next

This scaffold intentionally ships with **empty models/serializers/views**
and **placeholder pages** so the platform can be built module-by-module:

1. Custom `User` model is already wired up (`apps.users.models.User`) with
   UUID primary key and `role` field (admin / moderator / user).
2. Next step: build the **Authentication module** — registration, JWT login,
   email verification, Google OAuth, password reset — inside
   `apps/authentication/` and `apps/users/`.
3. Then proceed module by module per the project apps already scaffolded:
   genres → movies → reviews → comments → watchlist → favorites → chat →
   notifications.

Each module should get: models → serializers → Generic API views → urls →
tests, then the matching React feature slice + pages + API wiring.
