# University Personnel Information Management System (UPIMS)

A full-stack web application for managing university personnel records.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS |
| Backend | Spring Boot 3.5, Java 25, Spring Data JPA |
| Database | PostgreSQL |

## Project Structure

```
new-uni-cursor/
├── uni/          # React frontend (Vite)
└── backend/      # Spring Boot backend
```

## Getting Started

### Prerequisites
- Java 25
- Node.js + npm/pnpm
- PostgreSQL (running on port 5000)

### Database Setup
Create a database named `personnel` in PostgreSQL, then run the seed scripts:
```bash
psql -h localhost -p 5000 -U postgres -d personnel -f backend/seed.sql
psql -h localhost -p 5000 -U postgres -d personnel -f backend/seed_all_tables.sql
```

### Backend
```bash
cd backend
./gradlew bootRun
# Runs on http://localhost:8080
```

### Frontend
```bash
cd uni
npm install
npm run dev
# Runs on http://localhost:5173
```

## Environment Variables

Copy `backend/.env.example` and fill in your database credentials:
```
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5000/personnel
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=your_password
```

## Features
- 📊 Dashboard with live personnel statistics
- 👥 Personnel directory with search & filters
- ➕ Add, edit, delete personnel records
- 📋 Table & Card view modes
- 🔄 Fallback to demo data when backend is offline
