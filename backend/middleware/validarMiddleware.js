const {
    validarEmail,
    validarPassword,
    validarCampoRequerido,
    validarId,
    validarColorHex,
    validarRol,
} = require('../utilidades/validadores');

// Validar datos de registro
const validarRegistro = (req, res, next) => {
    const { nombre, email, password } = req.body;
    const errores = [];

    if (!validarCampoRequerido(nombre)) {
        errores.push('El nombre es requerido');
    }

    if (!validarEmail(email)) {
        errores.push('El email no es válido');
    }

    if (!validarPassword(password)) {
        errores.push('La contraseña debe tener al menos 6 caracteres');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos de registro inválidos',
            errores,
        });
    }

    next();
};

// Validar datos de login
const validarLogin = (req, res, next) => {
    const { email, password } = req.body;
    const errores = [];

    if (!validarEmail(email)) {
        errores.push('El email no es válido');
    }

    if (!validarCampoRequerido(password)) {
        errores.push('La contraseña es requerida');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos de login inválidos',
            errores,
        });
    }

    next();
};

// Validar creación de pizarra
const validarCrearPizarra = (req, res, next) => {
    const { nombre } = req.body;
    const errores = [];

    if (!validarCampoRequerido(nombre)) {
        errores.push('El nombre de la pizarra es requerido');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos de pizarra inválidos',
            errores,
        });
    }

    next();
};

// Validar creación de nota
const validarCrearNota = (req, res, next) => {
    const { titulo, pizarra_id } = req.body;
    const errores = [];

    if (!validarCampoRequerido(titulo)) {
        errores.push('El título de la nota es requerido');
    }

    if (!validarId(pizarra_id)) {
        errores.push('El ID de la pizarra no es válido');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos de nota inválidos',
            errores,
        });
    }

    next();
};

// Validar actualización de nota
const validarActualizarNota = (req, res, next) => {
    const { color } = req.body;
    const errores = [];

    // Si se proporciona un color, validarlo
    if (color && !validarColorHex(color)) {
        errores.push('El color debe ser un valor hexadecimal válido (ej: #FFEB3B)');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos de actualización inválidos',
            errores,
        });
    }

    next();
};

// Validar parámetro ID
const validarParamId = (req, res, next) => {
    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            error: 'ID inválido',
            mensaje: 'El ID debe ser un número positivo',
        });
    }

    next();
};

// Validar agregar miembro
const validarAgregarMiembro = (req, res, next) => {
    const { usuario_id, rol } = req.body;
    const errores = [];

    if (!validarId(usuario_id)) {
        errores.push('El ID del usuario no es válido');
    }

    if (rol && !validarRol(rol)) {
        errores.push('El rol debe ser: propietario, editor o miembro');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            error: 'Datos inválidos',
            errores,
        });
    }

    next();
};

module.exports = {
    validarRegistro,
    validarLogin,
    validarCrearPizarra,
    validarCrearNota,
    validarActualizarNota,
    validarParamId,
    validarAgregarMiembro,
};
