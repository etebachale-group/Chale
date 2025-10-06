# Chalé – Plataforma de streaming (MVP)

Monorepo mínimo con frontend (Next.js) y backend (Express + Sequelize + MySQL).

## Requisitos
- Node.js 18+ (recomendado 20)
- XAMPP (MySQL) en desarrollo o Docker

## Estructura
- backend: API REST + Socket.IO
- frontend: Next.js (App Router) + Tailwind + Framer Motion

## Variables de entorno
Copia `backend/.env.example` a `backend/.env` y ajusta según tu entorno (XAMPP usa root sin password por defecto).

## Base de datos
Opción A: XAMPP (recomendado en dev)
- Abre XAMPP Control Panel y enciende Apache y MySQL.
- phpMyAdmin: http://localhost/phpmyadmin/
- Credenciales por defecto (dev): usuario `root`, contraseña vacía, puerto 3306.
- Ejecuta `backend/db_init.sql` en phpMyAdmin (Import) o por CLI: `mysql -u root < db_init.sql`.

Opción B: Docker
- Desde `backend/`, ejecuta docker-compose para levantar MySQL y backend.

## Backend
Instala dependencias y arranca:

```powershell
cd backend
npm install
npm run seed # si quieres sembrar superadmin y planes
npm run dev
```

- Rutas principales:
  - POST /api/auth/register
  - POST /api/auth/login
  - GET /api/auth/me
  - GET /api/videos?limit=10&offset=0
  - GET /api/videos/:id
  - POST /api/videos/upload (creador/admin)
  - POST /api/videos/:id/like (auth)
  - POST /api/videos/:id/comment (auth)
  - POST /api/live/start (creador/admin)
  - GET /api/live, GET /api/live/:id
  - POST /api/payments/subscribe (auth)
  - /api/admin/* (protegido por rol)

Notas de seguridad: usa JWT_SECRET fuerte, habilita HTTPS y considera rate limiting y CORS restringido en producción.

## Frontend
El frontend Next.js está en `/frontend` con Tailwind y componentes base. Ejecuta:

```powershell
cd frontend
npm install
npm run dev
```

Ajusta `src/lib/api.js` para apuntar al backend si no es http://localhost:5000.

## Tests
En backend:
```powershell
cd backend
npm test
```

## Seeds
- Superadmin: superadmin@chale.local / Admin123! (cámbialo en producción)
- Planes: Gratis, Básico, Exclusivo
- 5 videos mock (rutas de ejemplo en uploads/)

## FFmpeg y HLS (mock)
- Puedes convertir videos a HLS con:
```powershell
ffmpeg -i input.mp4 -codec: copy -start_number 0 -hls_time 4 -hls_list_size 0 -f hls output.m3u8
```
Integra un job más adelante (no incluido por defecto).

## Swagger/OpenAPI
- (Opcional) Se puede añadir en `/api/docs` en el futuro.

## Logo
Coloca tu logo en `frontend/public/img/logo.png` y se usará en el Navbar y Login.
