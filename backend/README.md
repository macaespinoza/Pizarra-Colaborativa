# Backend - Pizarra Colaborativa

Backend para una aplicación de pizarra colaborativa con notas en tiempo real.

## 🚀 Tecnologías

- **Node.js** + **Express**: Framework web
- **PostgreSQL**: Base de datos relacional
- **Socket.io**: Comunicación en tiempo real
- **JWT**: Autenticación y autorización
- **bcrypt**: Encriptación de contraseñas

## 📁 Estructura del Proyecto

```
backend/
├── config/              # Configuraciones
│   ├── baseDatos.js     # Conexión a PostgreSQL
│   └── socket.js        # Configuración de Socket.io
├── controladores/       # Lógica de negocio
│   ├── authControlador.js
│   ├── pizarraControlador.js
│   ├── notaControlador.js
│   └── usuarioControlador.js
├── modelos/            # Modelos de datos
│   ├── Usuario.js
│   ├── Pizarra.js
│   ├── Nota.js
│   └── MiembroPizarra.js
├── rutas/              # Definición de rutas
│   ├── authRutas.js
│   ├── pizarraRutas.js
│   ├── notaRutas.js
│   └── usuarioRutas.js
├── middleware/         # Middleware personalizado
│   ├── authMiddleware.js
│   └── validarMiddleware.js
├── sockets/           # Eventos de WebSocket
│   └── notaSocket.js
├── utilidades/        # Funciones auxiliares
│   ├── jwt.js
│   └── validadores.js
├── app.js             # Configuración de Express
└── server.js          # Punto de entrada
```

## 🗄️ Base de Datos

### Tablas necesarias:

```sql
-- Tabla de usuarios
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de pizarras
CREATE TABLE pizarras (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(200) NOT NULL,
  descripcion TEXT,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de notas
CREATE TABLE notas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  contenido TEXT,
  color VARCHAR(7) DEFAULT '#FFEB3B',
  posicion_x INTEGER DEFAULT 0,
  posicion_y INTEGER DEFAULT 0,
  pizarra_id INTEGER REFERENCES pizarras(id) ON DELETE CASCADE,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha_creacion TIMESTAMP DEFAULT NOW(),
  fecha_modificacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de miembros de pizarra
CREATE TABLE miembros_pizarra (
  id SERIAL PRIMARY KEY,
  pizarra_id INTEGER REFERENCES pizarras(id) ON DELETE CASCADE,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
  rol VARCHAR(50) DEFAULT 'miembro',
  fecha_union TIMESTAMP DEFAULT NOW(),
  UNIQUE(pizarra_id, usuario_id)
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_notas_pizarra ON notas(pizarra_id);
CREATE INDEX idx_miembros_pizarra ON miembros_pizarra(pizarra_id);
CREATE INDEX idx_miembros_usuario ON miembros_pizarra(usuario_id);
```

## ⚙️ Instalación

1. **Clonar el repositorio e instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
```bash
cp .env.example .env
```

Editar `.env` con tus credenciales:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=pizarra_db
JWT_SECRET=tu_clave_secreta
```

3. **Crear la base de datos:**
```bash
createdb pizarra_db
```

4. **Ejecutar el script SQL para crear las tablas** (ver sección Base de Datos)

## 🏃 Ejecución

### Modo desarrollo:
```bash
npm run dev
```

### Modo producción:
```bash
npm start
```

El servidor estará disponible en `http://localhost:3001`

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/perfil` - Obtener perfil (requiere auth)

### Pizarras
- `POST /api/pizarras` - Crear pizarra
- `GET /api/pizarras` - Listar pizarras del usuario
- `GET /api/pizarras/:id` - Obtener pizarra específica
- `PUT /api/pizarras/:id` - Actualizar pizarra
- `DELETE /api/pizarras/:id` - Eliminar pizarra
- `POST /api/pizarras/:id/miembros` - Agregar miembro
- `DELETE /api/pizarras/:id/miembros/:usuarioId` - Eliminar miembro

### Notas
- `POST /api/notas` - Crear nota
- `GET /api/notas/pizarra/:pizarraId` - Listar notas de una pizarra
- `GET /api/notas/:id` - Obtener nota específica
- `PUT /api/notas/:id` - Actualizar nota
- `PATCH /api/notas/:id/posicion` - Actualizar posición
- `DELETE /api/notas/:id` - Eliminar nota

### Usuarios
- `GET /api/usuarios` - Listar usuarios
- `GET /api/usuarios/:id` - Obtener usuario
- `PUT /api/usuarios/:id` - Actualizar usuario
- `DELETE /api/usuarios/:id` - Eliminar usuario

## 🔌 Eventos de Socket.io

### Cliente → Servidor:
- `unirse_pizarra` - Unirse a una pizarra
- `salir_pizarra` - Salir de una pizarra
- `actualizar_nota` - Actualizar nota en tiempo real
- `mover_nota` - Mover nota
- `eliminar_nota` - Eliminar nota

### Servidor → Cliente:
- `nota_creada` - Nueva nota creada
- `nota_actualizada` - Nota actualizada
- `nota_movida` - Nota movida
- `nota_eliminada` - Nota eliminada
- `error` - Error en operación

## 🔐 Autenticación

El sistema usa JWT (JSON Web Tokens) para autenticación. Incluir el token en el header:

```
Authorization: Bearer <token>
```

## 📝 Notas

- Todas las rutas (excepto registro y login) requieren autenticación
- Los roles de miembros son: `propietario`, `editor`, `miembro`
- Solo el propietario puede eliminar pizarras y gestionar miembros
- Las actualizaciones en tiempo real se manejan con Socket.io
