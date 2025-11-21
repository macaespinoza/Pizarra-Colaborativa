# 🚀 Guía de Instalación y Configuración

## Paso 1: Configurar la Base de Datos PostgreSQL

### Instalar PostgreSQL
Si no tienes PostgreSQL instalado, descárgalo desde: https://www.postgresql.org/download/

### Crear la Base de Datos

```bash
# Abrir terminal de PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE pizarra_db;

# Salir
\q
```

### Ejecutar el Script SQL

```bash
# Navegar al directorio backend
cd backend

# Ejecutar el script de creación de tablas
psql -U postgres -d pizarra_db -f database.sql
```

## Paso 2: Configurar el Backend

### Instalar Dependencias

```bash
cd backend
npm install
```

### Configurar Variables de Entorno

Crea un archivo `.env` en la carpeta `backend` con el siguiente contenido:

```env
NODE_ENV=development
PORT=3001

# Base de datos PostgreSQL - CAMBIAR CON TUS CREDENCIALES
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=TU_PASSWORD_AQUI
DB_NAME=pizarra_db

# JWT - CAMBIAR EN PRODUCCIÓN
JWT_SECRET=mi_clave_secreta_super_segura_cambiar_en_produccion_123456
JWT_EXPIRES_IN=7d

# Frontend URL (para CORS)
FRONTEND_URL=http://localhost:3000
```

**IMPORTANTE**: Cambia `DB_PASSWORD` por tu contraseña de PostgreSQL.

### Iniciar el Servidor Backend

```bash
# Modo desarrollo (con nodemon)
npm run dev

# O modo producción
npm start
```

El servidor debería iniciar en `http://localhost:3001`

## Paso 3: Configurar el Frontend

### Iniciar el Servidor Frontend

Navega a la carpeta `frontend`:

```bash
cd frontend
```

**Opción B - Node.js:**
```bash
npx http-server -p 3000
```


El frontend estará en `http://localhost:3000`

## Paso 4: Probar la Aplicación

1. Abre tu navegador en `http://localhost:3000`
2. Registra un nuevo usuario
3. Crea una pizarra
4. Agrega notas y prueba arrastrarlas
5. Abre otra ventana del navegador para ver la sincronización en tiempo real

## 🐛 Solución de Problemas

### Error: "SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string"

**Solución**: Asegúrate de que en el archivo `.env` la variable `DB_PASSWORD` tenga un valor (tu contraseña de PostgreSQL).

### Error: "database pizarra_db does not exist"

**Solución**: Ejecuta:
```bash
createdb pizarra_db
psql -U postgres -d pizarra_db -f backend/database.sql
```

### Error: "Cannot GET /api/..."

**Solución**: Verifica que el backend esté corriendo en `http://localhost:3001`

### Error de CORS

**Solución**: Asegúrate de que en el archivo `.env` la variable `FRONTEND_URL` sea `http://localhost:3000`

### Socket.io no conecta

**Solución**: 
1. Verifica que el backend esté corriendo
2. Abre la consola del navegador y busca errores
3. Verifica que el token JWT sea válido

## 📝 Comandos Útiles

### Backend
```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev

# Iniciar en modo producción
npm start
```

### Base de Datos
```bash
# Conectar a PostgreSQL
psql -U postgres

# Conectar a la base de datos específica
psql -U postgres -d pizarra_db

# Ver tablas
\dt

# Ver datos de una tabla
SELECT * FROM usuarios;

# Salir
\q
```

## ✅ Verificación

Si todo está configurado correctamente, deberías ver:

**Backend:**
```
=================================
🚀 Servidor iniciado correctamente
📡 Puerto: 3001
🌐 URL: http://localhost:3001
🔌 WebSocket: ws://localhost:3001
=================================
✅ Conectado a PostgreSQL
🔍 Verificando conexión a la base de datos...
✅ Base de datos conectada correctamente
🔌 Socket.io inicializado correctamente
```

**Frontend:**
- Página de login/registro visible
- Sin errores en la consola del navegador
- Puedes registrarte e iniciar sesión

## 🎉 ¡Listo!

Tu aplicación de Pizarra Colaborativa está lista para usar.
