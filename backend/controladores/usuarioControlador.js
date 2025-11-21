const Usuario = require('../modelos/Usuario');

// Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.listarTodos();

        res.json({
            usuarios,
            total: usuarios.length,
        });
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({
            error: 'Error al obtener usuarios',
            mensaje: error.message,
        });
    }
};

// Obtener usuario por ID
const obtenerUsuarioPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await Usuario.buscarPorId(id);

        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado',
            });
        }

        res.json({
            usuario,
        });
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({
            error: 'Error al obtener usuario',
            mensaje: error.message,
        });
    }
};

// Actualizar usuario
const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email } = req.body;
        const usuario_id = req.usuario.id;

        // Solo puede actualizar su propio perfil
        if (parseInt(id) !== usuario_id) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo puedes actualizar tu propio perfil',
            });
        }

        const usuarioActualizado = await Usuario.actualizar(id, {
            nombre,
            email,
        });

        if (!usuarioActualizado) {
            return res.status(404).json({
                error: 'Usuario no encontrado',
            });
        }

        res.json({
            mensaje: 'Usuario actualizado exitosamente',
            usuario: usuarioActualizado,
        });
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({
            error: 'Error al actualizar usuario',
            mensaje: error.message,
        });
    }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        // Solo puede eliminar su propio perfil
        if (parseInt(id) !== usuario_id) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo puedes eliminar tu propio perfil',
            });
        }

        await Usuario.eliminar(id);

        res.json({
            mensaje: 'Usuario eliminado exitosamente',
        });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({
            error: 'Error al eliminar usuario',
            mensaje: error.message,
        });
    }
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario,
};
