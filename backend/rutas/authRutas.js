const express = require('express');
const router = express.Router();
const { registro, login, obtenerPerfil } = require('../controladores/authControlador');
const { verificarAuth } = require('../middleware/authMiddleware');
const { validarRegistro, validarLogin } = require('../middleware/validarMiddleware');

// Rutas públicas
router.post('/registro', validarRegistro, registro);
router.post('/login', validarLogin, login);

// Rutas protegidas
router.get('/perfil', verificarAuth, obtenerPerfil);

module.exports = router;
