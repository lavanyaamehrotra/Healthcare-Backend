# CareTrack (Node.js) — Healthcare Backend

This is a Node.js + Express + Sequelize backend implementing the same API spec:
- JWT auth (register/login)
- Manage Patients (per-user)
- Manage Doctors (global)
- Map Patients to Doctors

## Quick start

1. Install dependencies:
```bash
npm install
```

2. Configure `.env` (copy `.env.example` to `.env`).

3. Create Postgres DB:
```sql
CREATE DATABASE caretrack_db;
```

Set `DATABASE_URL=postgres://postgres:YOURPASS@localhost:5432/caretrack_db`

4. Start server:
```bash
npm start
```

Server will auto-sync models and run at `http://localhost:3000`.

## API Endpoints (same as your original spec)

Auth:
- POST /api/auth/register
- POST /api/auth/login

Patients:
- POST /api/patients
- GET /api/patients
- GET /api/patients/:id
- PUT /api/patients/:id
- DELETE /api/patients/:id

Doctors:
- POST /api/doctors
- GET /api/doctors
- GET /api/doctors/:id
- PUT /api/doctors/:id
- DELETE /api/doctors/:id

Mappings:
- POST /api/mappings
- GET /api/mappings
- GET /api/mappings/:patientId
- DELETE /api/mappings/:id

## Notes
- Uses Sequelize ORM and `sequelize.sync()` for quick setup (no manual migrations needed).
- For production, use migrations and set `NODE_ENV=production`.
