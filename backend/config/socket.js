const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io;

// Inicializar Socket.io
const inicializarSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:3000',
            methods: ['GET', 'POST'],
            credentials: true,
        },
    });

    // Middleware de autenticación para Socket.io
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Autenticación requerida'));
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key_default_change_in_production');
            socket.userId = decoded.id;
            socket.email = decoded.email;
            next();
        } catch (error) {
            next(new Error('Token inválido'));
        }
    });

    // Eventos de conexión
    io.on('connection', (socket) => {
        console.log(`✅ Usuario conectado: ${socket.userId} - Socket ID: ${socket.id}`);

        // Unirse a una sala (pizarra)
        socket.on('unirse_pizarra', (pizarraId) => {
            socket.join(`pizarra_${pizarraId}`);
            console.log(`👤 Usuario ${socket.userId} se unió a la pizarra ${pizarraId}`);
        });

        // Salir de una sala (pizarra)
        socket.on('salir_pizarra', (pizarraId) => {
            socket.leave(`pizarra_${pizarraId}`);
            console.log(`👋 Usuario ${socket.userId} salió de la pizarra ${pizarraId}`);
        });

        // Desconexión
        socket.on('disconnect', () => {
            console.log(`❌ Usuario desconectado: ${socket.userId}`);
        });
    });

    console.log('🔌 Socket.io inicializado correctamente');
    return io;
};

// Obtener instancia de Socket.io
const obtenerIO = () => {
    if (!io) {
        throw new Error('Socket.io no ha sido inicializado');
    }
    return io;
};

module.exports = {
    inicializarSocket,
    obtenerIO,
};
