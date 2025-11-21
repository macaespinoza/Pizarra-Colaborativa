const express = require('express');
const router = express.Router();
const {
    crearNota,
    obtenerNotas,
    obtenerNotaPorId,
    actualizarNota,
    actualizarPosicion,
    eliminarNota,
} = require('../controladores/notaControlador');
const { verificarAuth } = require('../middleware/authMiddleware');
const {
    validarCrearNota,
    validarActualizarNota,
    validarParamId,
} = require('../middleware/validarMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarAuth);

// CRUD de notas
router.post('/', validarCrearNota, crearNota);
router.get('/pizarra/:pizarraId', validarParamId, obtenerNotas);
router.get('/:id', validarParamId, obtenerNotaPorId);
router.put('/:id', validarParamId, validarActualizarNota, actualizarNota);
router.patch('/:id/posicion', validarParamId, actualizarPosicion);
router.delete('/:id', validarParamId, eliminarNota);

module.exports = router;
