const express = require('express');
const router = express.Router();
const {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario,
} = require('../controladores/usuarioControlador');
const { verificarAuth } = require('../middleware/authMiddleware');
const { validarParamId } = require('../middleware/validarMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarAuth);

// CRUD de usuarios
router.get('/', obtenerUsuarios);
router.get('/:id', validarParamId, obtenerUsuarioPorId);
router.put('/:id', validarParamId, actualizarUsuario);
router.delete('/:id', validarParamId, eliminarUsuario);

module.exports = router;
