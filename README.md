# Pizarra Colaborativa

Aplicación web de pizarra colaborativa con notas en tiempo real. Permite a múltiples usuarios crear, editar y organizar notas de forma colaborativa.

## 🚀 Características

- ✅ **Autenticación**: Registro e inicio de sesión con JWT
- ✅ **Pizarras Colaborativas**: Crea y gestiona múltiples pizarras
- ✅ **Notas Interactivas**: Crea, edita y arrastra notas con colores personalizados
- ✅ **Tiempo Real**: Sincronización instantánea con Socket.io
- ✅ **Sistema de Roles**: Propietario, editor y miembro
- ✅ **Diseño Moderno**: Interfaz atractiva con tema oscuro

## 📁 Estructura del Proyecto

```
Producto-Portafolio/
├── backend/           # Servidor Node.js + Express + PostgreSQL
│   ├── config/        # Configuración de BD y Socket.io
│   ├── controladores/ # Lógica de negocio
│   ├── modelos/       # Modelos de datos
│   ├── rutas/         # Endpoints de la API
│   ├── middleware/    # Autenticación y validación
│   ├── sockets/       # Eventos WebSocket
│   ├── utilidades/    # Funciones auxiliares
│   └── server.js      # Punto de entrada
└── frontend/          # Cliente web (HTML + CSS + JS)
    ├── css/           # Estilos
    ├── js/            # Lógica del cliente
    └── index.html     # Página principal
```

## ⚙️ Instalación

### Backend

1. **Navegar al directorio del backend:**
```bash
cd backend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de PostgreSQL:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=pizarra_db
JWT_SECRET=tu_clave_secreta_muy_segura
PORT=3001
```

4. **Crear la base de datos:**
```bash
createdb pizarra_db
psql pizarra_db < database.sql
```

5. **Iniciar el servidor:**
```bash
npm run dev
```

El backend estará en `http://localhost:3001`

### Frontend

1. **Navegar al directorio del frontend:**
```bash
cd frontend
```

2. **Iniciar un servidor HTTP:**

**Opción A - Python:**
```bash
python -m http.server 3000
```

**Opción B - Node.js:**
```bash
npx http-server -p 3000
```

**Opción C - VS Code Live Server:**
- Instala la extensión "Live Server"
- Click derecho en `index.html` → "Open with Live Server"

El frontend estará en `http://localhost:3000`

## 🎯 Uso

1. **Registro**: Crea una cuenta nueva
2. **Login**: Inicia sesión con tus credenciales
3. **Crear Pizarra**: Haz click en "+ Nueva Pizarra"
4. **Agregar Notas**: Dentro de una pizarra, click en "+ Nueva Nota"
5. **Organizar**: Arrastra las notas para organizarlas
6. **Colaborar**: Invita a otros usuarios y trabajen en tiempo real

## 🛠️ Tecnologías

### Backend
- Node.js + Express
- PostgreSQL
- Socket.io
- JWT (autenticación)
- bcrypt (encriptación)

### Frontend
- HTML5
- CSS3 (diseño moderno)
- JavaScript (Vanilla)
- Socket.io Client
- Fetch API

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/perfil` - Obtener perfil

### Pizarras
- `GET /api/pizarras` - Listar pizarras
- `POST /api/pizarras` - Crear pizarra
- `GET /api/pizarras/:id` - Obtener pizarra
- `PUT /api/pizarras/:id` - Actualizar pizarra
- `DELETE /api/pizarras/:id` - Eliminar pizarra

### Notas
- `GET /api/notas/pizarra/:id` - Listar notas
- `POST /api/notas` - Crear nota
- `PUT /api/notas/:id` - Actualizar nota
- `PATCH /api/notas/:id/posicion` - Actualizar posición
- `DELETE /api/notas/:id` - Eliminar nota

## 🔌 Eventos Socket.io

- `unirse_pizarra` - Unirse a una pizarra
- `salir_pizarra` - Salir de una pizarra
- `nota_creada` - Nueva nota creada
- `nota_actualizada` - Nota actualizada
- `nota_movida` - Nota movida
- `nota_eliminada` - Nota eliminada

## 👥 Autor

Maca Espinoza Gatica

## 📄 Licencia

ISC
