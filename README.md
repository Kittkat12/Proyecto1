# Habitos Backend (Semana 1)

Backend en Node.js con Express y MongoDB Atlas usando Mongoose.
Incluye endpoints para crear, actualizar y eliminar hábitos.

## Requisitos
- Node.js (LTS recomendado)
- Cuenta y cluster en MongoDB Atlas
- Git (para subir a GitHub)

## Instalación
En la raíz del proyecto:

## Configuración (.env)
Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`.

Ejemplo:
MONGODB_URI=mongodb://Name****:password@ac-wchbdng-shard-00-00.8iz99pv.mongodb.net:27017,ac-wchbdng-shard-00-01.8iz99pv.mongodb.net:27017,ac-wchbdng-shard-00-02.8iz99pv.mongodb.net:27017/habitos_db?authSource=admin&replicaSet=atlas-5io5e3-shard-0&retryWrites=true&w=majority&appName=Cluster0&tls=true&tlsInsecure=true
PORT=3000
PORT=3000

Luego ejecuta:
npm install
npm run dev

```bash
npm install


# ********************* Actualización Semana#2 ***************************
# Proyecto de Hábitos - Semana 2

Aplicación web para la gestión de hábitos desarrollada con **Express.js + MongoDB Atlas** (backend) y **Next.js + Redux Toolkit** (frontend).

## Estructura del proyecto

* `backend/` → API REST con Express, Mongoose y MongoDB Atlas
* `frontend/` → Aplicación web con Next.js y Redux Toolkit

## Requisitos previos

* Node.js (v18 o superior recomendado)
* npm
* MongoDB Atlas (cadena de conexión en `.env` del backend)

---

## Configuración y ejecución del backend

1. Entrar a la carpeta backend:

   ```bash
   cd backend
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Crear/editar archivo `.env` con las variables necesarias:

   * `MONGODB_URI`
   * `PORT=3001`

4. Ejecutar backend:

   ```bash
   npm run dev
   ```

5. Probar endpoint:

   * `http://localhost:3001/habits`

---

## Configuración y ejecución del frontend

1. Entrar a la carpeta frontend:

   ```bash
   cd frontend
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Ejecutar frontend:

   ```bash
   npm run dev
   ```

4. Abrir en navegador:

   * `http://localhost:3000`

---

## Funcionalidades implementadas en Semana 2

* Configuración inicial de proyecto en **Next.js**
* Integración de **Redux Toolkit** en Next.js
* Integración de request **GET** al backend para obtener hábitos
* Separación del repositorio en carpetas `backend` y `frontend`
* Archivo `README.md` con instrucciones de ejecución

---

## Nota

Actualmente, si no existen hábitos en la base de datos, el frontend muestra el mensaje:

**"No hay hábitos registrados."**

---

## Rama de entrega

* `semana2`
