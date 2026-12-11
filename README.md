# Todo App: React + Spring Boot + MySQL

A small full-stack todo list, set up for deployment on Vercel (frontend), Render (backend) and a hosted MySQL-compatible database.

```
todo-app/
├── backend/     Spring Boot 3 REST API (Java 21, Maven, JPA, MySQL driver, Dockerfile)
└── frontend/    React 19 + Vite
```

## API

| Method | Path | Body | Result |
|---|---|---|---|
| GET | /api/health | | `{"status":"UP"}` |
| GET | /api/todos | | list of todos |
| POST | /api/todos | `{"title":"..."}` | created todo |
| PUT | /api/todos/{id} | `{"title":"...","completed":true}` | updated todo |
| DELETE | /api/todos/{id} | | 204 |

## Run locally

Needs Java 21, Maven, Node 20+, and MySQL on localhost:3306.

```bash
# Terminal 1: backend on http://localhost:8080
cd backend
mvn spring-boot:run          # uses root/root by default; override with DB_USERNAME / DB_PASSWORD

# Terminal 2: frontend on http://localhost:5173
cd frontend
cp .env.example .env         # Windows: copy .env.example .env
npm install
npm run dev
```

## Environment variables

Backend (set on Render):

| Variable | Example |
|---|---|
| DB_URL | `jdbc:mysql://<host>:4000/tododb?sslMode=VERIFY_IDENTITY` |
| DB_USERNAME | `abc123.root` |
| DB_PASSWORD | your database password |
| FRONTEND_URL | `https://your-app.vercel.app` |

Frontend (set on Vercel):

| Variable | Example |
|---|---|
| VITE_API_URL | `https://your-backend.onrender.com` |
