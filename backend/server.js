require('dotenv').config();
const http = require('http');
const app = require('./app');
const { verificarConexion } = require('./config/baseDatos');
const { inicializarSocket } = require('./config/socket');
const { configurarEventosNota } = require('./sockets/notaSocket');

const PORT = process.env.PORT || 3001;

// Crear servidor HTTP
const server = http.createServer(app);

// Inicializar Socket.io
inicializarSocket(server);

// Configurar eventos de Socket.io
configurarEventosNota();

// Función para iniciar el servidor
const iniciarServidor = async () => {
    try {
        // Verificar conexión a la base de datos
        await verificarConexion();

        // Iniciar servidor
        server.listen(PORT, () => {
            console.log('=================================');
            console.log('🚀 Servidor iniciado correctamente');
            console.log(`📡 Puerto: ${PORT}`);
            console.log(`🌐 URL: http://localhost:${PORT}`);
            console.log(`🔌 WebSocket: ws://localhost:${PORT}`);
            console.log('=================================');
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

// Manejo de cierre graceful
process.on('SIGTERM', () => {
    console.log('⚠️  SIGTERM recibido, cerrando servidor...');
    server.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('\n⚠️  SIGINT recibido, cerrando servidor...');
    server.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
    });
});

// Iniciar servidor
iniciarServidor();
