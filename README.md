📸 Like Me - Red Social

Proyecto Full Stack que permite publicar posts con imágenes, conectando un frontend en React con un backend en Node.js y PostgreSQL.

## 🛠️ Instalación

1. **Clonar el repo e instalar dependencias:**
   ```bash
   npm install
   npm install pg
Base de Datos:
Crea una base de datos llamada likeme y ejecuta:

SQL
CREATE TABLE posts (id SERIAL, titulo VARCHAR(25), img VARCHAR(1000), descripcion VARCHAR(255), likes INT);
Configuración:
Ajusta tus credenciales de Postgres en consultas.js.

🚀 Ejecución
Debes tener dos terminales abiertas:

Terminal 1 (Backend): node index.js

Terminal 2 (Frontend): npm run dev

Accede a la app en http://localhost:5173.
