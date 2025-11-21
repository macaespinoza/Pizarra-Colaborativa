const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Crear aplicación Express
const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Importar rutas
const authRutas = require('./rutas/authRutas');
const pizarraRutas = require('./rutas/pizarraRutas');
const notaRutas = require('./rutas/notaRutas');
const usuarioRutas = require('./rutas/usuarioRutas');

// Configurar rutas
app.use('/api/auth', authRutas);
app.use('/api/pizarras', pizarraRutas);
app.use('/api/notas', notaRutas);
app.use('/api/usuarios', usuarioRutas);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de Pizarra Colaborativa',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            pizarras: '/api/pizarras',
            notas: '/api/notas',
            usuarios: '/api/usuarios',
        },
    });
});

// Ruta de health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
    });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: `La ruta ${req.method} ${req.url} no existe`,
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('Error global:', err);
    res.status(err.status || 500).json({
        error: 'Error del servidor',
        mensaje: err.message || 'Ha ocurrido un error inesperado',
    });
});

module.exports = app;
