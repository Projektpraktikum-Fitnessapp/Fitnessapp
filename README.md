# Fitnessapp

Projektpraktikum Fitnessapp: React-Frontend, FastAPI-Backend und PostgreSQL-Datenbank, alles per Docker Compose startbar.

## Architektur

```
Browser ──> frontend (nginx, :8080) ──/api──> backend (FastAPI, :8000) ──> db (PostgreSQL)
```

| Ordner      | Inhalt                                                            |
|-------------|-------------------------------------------------------------------|
| `frontend/` | React + Vite, wird gebaut und von nginx ausgeliefert. nginx leitet `/api/*` ans Backend weiter. |
| `backend/`  | FastAPI + SQLAlchemy. Tabellen werden beim Start automatisch angelegt. |

## Starten

```bash
cp .env.example .env   # optional, sonst gelten die Default-Werte
docker compose up --build
```

- Frontend: http://localhost:8080
- API-Doku (Swagger): http://localhost:8000/docs

Stoppen mit `docker compose down`. Mit `docker compose down -v` wird zusätzlich die Datenbank gelöscht.

## API

| Methode | Pfad             | Beschreibung              |
|---------|------------------|---------------------------|
| GET     | `/api/health`    | Health Check              |
| GET     | `/api/exercises` | Alle Übungen auflisten    |
| POST    | `/api/exercises` | Übung anlegen (`name`, `muscle_group`) |

## Lokale Entwicklung ohne Docker

```bash
# Backend (Postgres muss laufen, z.B. `docker compose up db` mit freigegebenem Port)
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
DATABASE_URL=postgresql+psycopg://fitness:change-me@localhost:5432/fitness uvicorn app.main:app --reload

# Frontend (leitet /api an localhost:8000 weiter)
cd frontend
npm install
npm run dev
```

## Troubleshooting

**Backend bricht mit `connection timeout expired` ab:** Die Container können sich gegenseitig nicht erreichen. Das passiert z.B. wenn `ufw` aktiv ist und `DEFAULT_FORWARD_POLICY="DROP"` in `/etc/default/ufw` steht, da dann der Traffic im Docker-Netz verworfen wird. Lösung: Forwarding für die Docker-Bridges in der Firewall erlauben.
