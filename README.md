This project demonstrates a production-style 4-tier architecture using Docker and Docker Compose.
It showcases how modern backend systems are structured with reverse proxying, service isolation, healthchecks, networking, and caching.

🧱 Architecture Overview
Client (Browser)
        │
        ▼
NGINX (Reverse Proxy)
        │
        ▼
Node.js Backend (Express API)
        │
        ▼
Redis (Cache / Data Store)

Key Design Principles

Single public entry point (NGINX)

Internal service-to-service communication

Environment-driven configuration

Health-aware container orchestration

Persistent Redis storage via volumes

🛠️ Tech Stack

NGINX – Reverse proxy & gateway

Node.js (Express) – Backend REST API

Redis – Cache / datastore

Docker & Docker Compose – Containerization & orchestration

📁 Project Structure
grind_project_3/
├── docker-compose.yml
├── Dockerfile              # Backend Dockerfile
├── .dockerignore
├── index.js                # Express backend
├── package.json
├── package-lock.json
│
└── nginx/
    ├── Dockerfile          # NGINX Dockerfile
    └── nginx.conf          # NGINX reverse proxy config

⚙️ Features

✅ Reverse proxy using NGINX

✅ Backend API containerized with Node.js

✅ Redis integration for caching

✅ Docker healthchecks for backend & Redis

✅ Automatic service restart policies

✅ Persistent Redis data using Docker volumes

✅ Custom Docker bridge network

✅ Clean Git hygiene with .gitignore

🌐 API Endpoints
Health Check
GET /health


Response:

{
  "status": "ok",
  "environment": "production"
}

Redis Counter (Cache Demo)
GET /count


Increments a counter stored in Redis

Refreshing the endpoint increases the value

Example response:

{
  "visits": 5
}

🐳 Running the Project
Prerequisites

Docker

Docker Compose

Start the full stack
docker-compose up --build

🔍 Access the Application

Use only NGINX as the entry point:

http://localhost
http://localhost/health
http://localhost/count


The backend (3000) and Redis (6379) are internal services and should not be accessed directly.

🧪 Healthchecks

Backend: HTTP /health endpoint

Redis: redis-cli ping

Docker Compose ensures:

Backend starts only after Redis is healthy

NGINX starts only after backend is healthy

🔐 Configuration

All infrastructure-specific values are injected via environment variables:

PORT=3000
REDIS_HOST=redis
REDIS_PORT=6379
NODE_ENV=production


No hard-coded infrastructure values are used.

📦 Data Persistence

Redis data is persisted using Docker volumes:

redis-data:/data


This ensures data survives container restarts.

📈 What This Project Demonstrates

Real-world Docker Compose usage

Service discovery via Docker networking

Reverse proxy configuration

Health-based orchestration

Production-ready container practices

This is not a tutorial toy project — it reflects how real systems are wired.

🧑‍💻 Author

GAURAV BANIKV
