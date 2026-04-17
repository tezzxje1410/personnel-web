# Backend (Spring Boot + PostgreSQL)

## Prereqs
- Java 25 (you already have it)
- One of:
  - Docker Desktop (recommended for local Postgres), or
  - A local PostgreSQL install

## Run PostgreSQL (Docker)
From `backend/`:

```powershell
docker compose up -d
```

This exposes PostgreSQL on `localhost:5432` with:
- DB: `personnel`
- User: `postgres`
- Pass: `123`

## Configure the app
The app reads standard Spring environment variables:
- `SPRING_DATASOURCE_URL` (default `jdbc:postgresql://localhost:5000/personnel`)
- `SPRING_DATASOURCE_USERNAME` (default `postgres`)
- `SPRING_DATASOURCE_PASSWORD` (default `123`)

Copy `.env.example` somewhere convenient (or set env vars in your shell).
For your local PostgreSQL 18 setup, use port `5000`.

## Run the app
From `backend/`:

```powershell
.\gradlew.bat bootRun
```

App runs on `http://localhost:8080`.

## Test the DB connection quickly
- Health:
  - `GET http://localhost:8080/actuator/health`
- Create a user:
  - `POST http://localhost:8080/api/users`
  - Body:

```json
{ "email": "test@example.com" }
```

- List users:
  - `GET http://localhost:8080/api/users`

