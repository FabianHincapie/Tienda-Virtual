# FHC Tecnologies — Tienda Virtual (Fullstack)

Proyecto fullstack tipo marketplace construido con:

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **DB:** PostgreSQL (Docker)
- **ORM:** Prisma
- **Estado:** Zustand
- **Data fetching:** React Query

---

## Requisitos

- Node.js (recomendado **18+**)
- Docker Desktop (para PostgreSQL)
- Git (opcional)

---

## Dependencias y ejecuciones

>## 1) Clonar / Descargar

=====BACKEND============
>##2  Entrar a la carpeta del proyecto
  cd Bact_tecno
> ##3 levantar la base de datos
docker compose up -d
>##4 Verificar que este arriba
>docker ps

##5 Crear el archivo .env yse le agrega este contenido
DATABASE_URL=postgresql://tienda:tienda123@localhost:5433/tienda?schema=public
PORT=4000
BASE_URL=http://localhost:4000

##6 Instalar dependencias Backend
npm install

##7 Aplicar migraciones
npx prisma migrate dev
node prisma/seed.js

## 8 Si se necesita reiniciar

npx prisma migrate reset
node prisma/seed.js

##9 EJECUTAR BACKEND
npm run dev

## ver la base de datos
npx prisma studio


=====FRONTEND========
##1 ingresar a la carpeta Front_virtual
  cd Front_virtual
  
##2 instalar dependencias de frontend

npm install

##3 Ejecutar Frontend

npm run dev









