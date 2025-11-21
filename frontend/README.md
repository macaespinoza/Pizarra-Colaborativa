# Frontend - Pizarra Colaborativa

Frontend para una aplicación de pizarra colaborativa con notas en tiempo real.

## 🚀 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con animaciones
- **JavaScript (Vanilla)**: Lógica de la aplicación
- **Socket.io Client**: Comunicación en tiempo real
- **Fetch API**: Peticiones HTTP

## 📁 Estructura del Proyecto

```
frontend/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos de la aplicación
└── js/
    ├── config.js       # Configuración
    ├── api.js          # Cliente API
    ├── socket.js       # Cliente Socket.io
    ├── auth.js         # Autenticación
    ├── boards.js       # Gestión de pizarras
    ├── notes.js        # Gestión de notas
    └── app.js          # Aplicación principal
```

## ⚙️ Configuración

Edita `js/config.js` para configurar las URLs del backend:

```javascript
const API_URL = 'http://localhost:3001/api';
const SOCKET_URL = 'http://localhost:3001';
```

## 🏃 Ejecución


### Node.js con http-server

```bash
npx http-server -p 3000
```

La aplicación estará disponible en `http://localhost:3000`

## ✨ Características

### Autenticación
- ✅ Registro de usuarios
- ✅ Inicio de sesión
- ✅ Persistencia de sesión con localStorage
- ✅ Cierre de sesión

### Pizarras
- ✅ Crear pizarras
- ✅ Listar pizarras del usuario
- ✅ Ver detalles de pizarra
- ✅ Sistema de roles (propietario, editor, miembro)

### Notas
- ✅ Crear notas con colores personalizados
- ✅ Editar notas
- ✅ Eliminar notas
- ✅ Arrastrar y soltar notas (drag & drop)
- ✅ Sincronización en tiempo real con Socket.io
- ✅ Múltiples usuarios pueden colaborar simultáneamente

### Diseño
- ✅ Interfaz moderna y atractiva
- ✅ Tema oscuro
- ✅ Animaciones suaves
- ✅ Responsive design
- ✅ Tipografía Google Fonts (Inter)

## 🎨 Colores de Notas

- 🟡 Amarillo (#FFEB3B)
- 🟠 Naranja (#FF9800)
- 🔴 Rosa (#E91E63)
- 🟣 Púrpura (#9C27B0)
- 🔵 Azul (#2196F3)
- 🟢 Verde (#4CAF50)

## 🔌 Eventos en Tiempo Real

El frontend escucha los siguientes eventos de Socket.io:

- `nota_creada`: Nueva nota creada por otro usuario
- `nota_actualizada`: Nota actualizada por otro usuario
- `nota_movida`: Nota movida por otro usuario
- `nota_eliminada`: Nota eliminada por otro usuario

## 📱 Responsive

La aplicación es completamente responsive y funciona en:
- 💻 Desktop
- 📱 Tablets
- 📱 Móviles

## 🔐 Seguridad

- Los tokens JWT se almacenan en localStorage
- Todas las peticiones incluyen el token en el header Authorization
- Socket.io requiere autenticación con token

## 🐛 Solución de Problemas

### Error de CORS
Asegúrate de que el backend tenga configurado CORS correctamente para permitir peticiones desde `http://localhost:3000`

### Socket.io no conecta
Verifica que:
1. El backend esté corriendo
2. La URL en `config.js` sea correcta
3. El token JWT sea válido

### Las notas no se sincronizan
1. Verifica la conexión de Socket.io en la consola del navegador
2. Asegúrate de estar en la misma pizarra que otros usuarios
3. Revisa los logs del backend

## 📝 Notas de Desarrollo

- El código está organizado en clases para mejor mantenibilidad
- Se usa el patrón Singleton para los managers
- Los eventos de Socket.io se configuran una sola vez
- El drag & drop usa eventos nativos del navegador
