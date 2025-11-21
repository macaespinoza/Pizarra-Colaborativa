const Usuario = require('../modelos/Usuario');
const { generarToken } = require('../utilidades/jwt');

// Registro de usuario
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        // Verificar si el usuario ya existe
        const usuarioExistente = await Usuario.buscarPorEmail(email);
        if (usuarioExistente) {
            return res.status(400).json({
                error: 'Usuario ya existe',
                mensaje: 'Ya existe un usuario registrado con este email',
            });
        }

        // Crear nuevo usuario
        const nuevoUsuario = await Usuario.crear({ nombre, email, password });

        // Generar token
        const token = generarToken({
            id: nuevoUsuario.id,
            email: nuevoUsuario.email,
            nombre: nuevoUsuario.nombre,
        });

        res.status(201).json({
            mensaje: 'Usuario registrado exitosamente',
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
            },
            token,
        });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({
            error: 'Error al registrar usuario',
            mensaje: error.message,
        });
    }
};

// Login de usuario
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar usuario
        const usuario = await Usuario.buscarPorEmail(email);
        if (!usuario) {
            return res.status(401).json({
                error: 'Credenciales inválidas',
                mensaje: 'Email o contraseña incorrectos',
            });
        }

        // Verificar contraseña
        const passwordValido = await Usuario.verificarPassword(password, usuario.password);
        if (!passwordValido) {
            return res.status(401).json({
                error: 'Credenciales inválidas',
                mensaje: 'Email o contraseña incorrectos',
            });
        }

        // Generar token
        const token = generarToken({
            id: usuario.id,
            email: usuario.email,
            nombre: usuario.nombre,
        });

        res.json({
            mensaje: 'Login exitoso',
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
            },
            token,
        });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({
            error: 'Error al iniciar sesión',
            mensaje: error.message,
        });
    }
};

// Obtener perfil del usuario autenticado
const obtenerPerfil = async (req, res) => {
    try {
        const usuario = await Usuario.buscarPorId(req.usuario.id);

        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado',
            });
        }

        res.json({
            usuario,
        });
    } catch (error) {
        console.error('Error al obtener perfil:', error);
        res.status(500).json({
            error: 'Error al obtener perfil',
            mensaje: error.message,
        });
    }
};

module.exports = {
    registro,
    login,
    obtenerPerfil,
};
