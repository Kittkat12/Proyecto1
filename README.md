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