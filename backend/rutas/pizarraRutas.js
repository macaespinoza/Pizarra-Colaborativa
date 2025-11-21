const express = require('express');
const router = express.Router();
const {
    crearPizarra,
    obtenerPizarras,
    obtenerPizarraPorId,
    actualizarPizarra,
    eliminarPizarra,
    agregarMiembro,
    eliminarMiembro,
} = require('../controladores/pizarraControlador');
const { verificarAuth } = require('../middleware/authMiddleware');
const {
    validarCrearPizarra,
    validarParamId,
    validarAgregarMiembro,
} = require('../middleware/validarMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarAuth);

// CRUD de pizarras
router.post('/', validarCrearPizarra, crearPizarra);
router.get('/', obtenerPizarras);
router.get('/:id', validarParamId, obtenerPizarraPorId);
router.put('/:id', validarParamId, actualizarPizarra);
router.delete('/:id', validarParamId, eliminarPizarra);

// Gestión de miembros
router.post('/:id/miembros', validarParamId, validarAgregarMiembro, agregarMiembro);
router.delete('/:id/miembros/:usuarioId', validarParamId, eliminarMiembro);

module.exports = router;
