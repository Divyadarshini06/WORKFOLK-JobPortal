# Workfolk Job Finder Portal

A full-stack job finder portal built with React, Spring Boot, JPA, and MySQL for XAMPP.

## Run locally

### 1. Start MySQL in XAMPP

Start Apache and MySQL in the XAMPP Control Panel. Import `database/schema.sql` into phpMyAdmin, or let Spring Boot create the `workfolk` database when the MySQL user has permission to do so.

### 2. Start the backend

```powershell
cd backend
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

REST endpoints:

- `GET /api/jobs` lists jobs; use `?q=designer` to search.
- `GET /api/jobs/{id}` gets one job.
- `POST /api/jobs` creates a job.
- `PUT /api/jobs/{id}` updates a job.
- `DELETE /api/jobs/{id}` deletes a job.

Create and update requests use JSON fields: `title`, `company`, `location`, `type`, `category`, `salary`, `description`, `logo`, and `color`. The required fields are validated and invalid requests return `400`.

### 3. Start the frontend

```powershell
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal. The frontend proxies `/api` requests to the Spring Boot server. If the backend or MySQL is offline, the UI displays curated demo roles so the experience is still available.

## MySQL configuration

The default XAMPP connection is `root` with an empty password and database `workfolk`. Override these with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` environment variables when needed.
