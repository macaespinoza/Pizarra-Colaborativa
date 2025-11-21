const { verificarToken } = require('../utilidades/jwt');

// Middleware para verificar autenticación
const verificarAuth = (req, res, next) => {
    try {
        // Obtener token del header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Token no proporcionado',
                mensaje: 'Debe incluir un token de autenticación en el header Authorization',
            });
        }

        const token = authHeader.substring(7); // Remover 'Bearer '

        // Verificar token
        const decoded = verificarToken(token);

        // Agregar información del usuario al request
        req.usuario = {
            id: decoded.id,
            email: decoded.email,
            nombre: decoded.nombre,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            error: 'Token inválido',
            mensaje: error.message,
        });
    }
};

// Middleware opcional de autenticación (no falla si no hay token)
const verificarAuthOpcional = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            const decoded = verificarToken(token);

            req.usuario = {
                id: decoded.id,
                email: decoded.email,
                nombre: decoded.nombre,
            };
        }

        next();
    } catch (error) {
        // Si hay error, simplemente continuar sin usuario autenticado
        next();
    }
};

module.exports = {
    verificarAuth,
    verificarAuthOpcional,
};
