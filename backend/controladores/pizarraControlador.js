const Pizarra = require('../modelos/Pizarra');
const MiembroPizarra = require('../modelos/MiembroPizarra');

// Crear pizarra
const crearPizarra = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const usuario_id = req.usuario.id;

        const nuevaPizarra = await Pizarra.crear({
            nombre,
            descripcion,
            usuario_id,
        });

        res.status(201).json({
            mensaje: 'Pizarra creada exitosamente',
            pizarra: nuevaPizarra,
        });
    } catch (error) {
        console.error('Error al crear pizarra:', error);
        res.status(500).json({
            error: 'Error al crear pizarra',
            mensaje: error.message,
        });
    }
};

// Obtener pizarras del usuario
const obtenerPizarras = async (req, res) => {
    try {
        const usuario_id = req.usuario.id;
        const pizarras = await Pizarra.listarPorUsuario(usuario_id);

        res.json({
            pizarras,
            total: pizarras.length,
        });
    } catch (error) {
        console.error('Error al obtener pizarras:', error);
        res.status(500).json({
            error: 'Error al obtener pizarras',
            mensaje: error.message,
        });
    }
};

// Obtener pizarra por ID
const obtenerPizarraPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea miembro
        const esMiembro = await Pizarra.esMiembro(id, usuario_id);
        if (!esMiembro) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes acceso a esta pizarra',
            });
        }

        const pizarra = await Pizarra.buscarPorId(id);

        if (!pizarra) {
            return res.status(404).json({
                error: 'Pizarra no encontrada',
            });
        }

        // Obtener miembros de la pizarra
        const miembros = await Pizarra.obtenerMiembros(id);

        res.json({
            pizarra,
            miembros,
        });
    } catch (error) {
        console.error('Error al obtener pizarra:', error);
        res.status(500).json({
            error: 'Error al obtener pizarra',
            mensaje: error.message,
        });
    }
};

// Actualizar pizarra
const actualizarPizarra = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea propietario
        const esPropietario = await MiembroPizarra.esPropietario(id, usuario_id);
        if (!esPropietario) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo el propietario puede actualizar la pizarra',
            });
        }

        const pizarraActualizada = await Pizarra.actualizar(id, {
            nombre,
            descripcion,
        });

        if (!pizarraActualizada) {
            return res.status(404).json({
                error: 'Pizarra no encontrada',
            });
        }

        res.json({
            mensaje: 'Pizarra actualizada exitosamente',
            pizarra: pizarraActualizada,
        });
    } catch (error) {
        console.error('Error al actualizar pizarra:', error);
        res.status(500).json({
            error: 'Error al actualizar pizarra',
            mensaje: error.message,
        });
    }
};

// Eliminar pizarra
const eliminarPizarra = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea propietario
        const esPropietario = await MiembroPizarra.esPropietario(id, usuario_id);
        if (!esPropietario) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo el propietario puede eliminar la pizarra',
            });
        }

        const pizarraEliminada = await Pizarra.eliminar(id);

        if (!pizarraEliminada) {
            return res.status(404).json({
                error: 'Pizarra no encontrada',
            });
        }

        res.json({
            mensaje: 'Pizarra eliminada exitosamente',
        });
    } catch (error) {
        console.error('Error al eliminar pizarra:', error);
        res.status(500).json({
            error: 'Error al eliminar pizarra',
            mensaje: error.message,
        });
    }
};

// Agregar miembro a pizarra
const agregarMiembro = async (req, res) => {
    try {
        const { id } = req.params;
        const { usuario_id: nuevo_usuario_id, rol } = req.body;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea propietario
        const esPropietario = await MiembroPizarra.esPropietario(id, usuario_id);
        if (!esPropietario) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo el propietario puede agregar miembros',
            });
        }

        // Verificar si el usuario ya es miembro
        const yaEsMiembro = await MiembroPizarra.buscar(id, nuevo_usuario_id);
        if (yaEsMiembro) {
            return res.status(400).json({
                error: 'El usuario ya es miembro de esta pizarra',
            });
        }

        const nuevoMiembro = await MiembroPizarra.agregar({
            pizarra_id: id,
            usuario_id: nuevo_usuario_id,
            rol: rol || 'miembro',
        });

        res.status(201).json({
            mensaje: 'Miembro agregado exitosamente',
            miembro: nuevoMiembro,
        });
    } catch (error) {
        console.error('Error al agregar miembro:', error);
        res.status(500).json({
            error: 'Error al agregar miembro',
            mensaje: error.message,
        });
    }
};

// Eliminar miembro de pizarra
const eliminarMiembro = async (req, res) => {
    try {
        const { id, usuarioId } = req.params;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea propietario
        const esPropietario = await MiembroPizarra.esPropietario(id, usuario_id);
        if (!esPropietario) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'Solo el propietario puede eliminar miembros',
            });
        }

        // No permitir eliminar al propietario
        const esElPropietario = await MiembroPizarra.esPropietario(id, usuarioId);
        if (esElPropietario) {
            return res.status(400).json({
                error: 'No se puede eliminar al propietario de la pizarra',
            });
        }

        await MiembroPizarra.eliminar(id, usuarioId);

        res.json({
            mensaje: 'Miembro eliminado exitosamente',
        });
    } catch (error) {
        console.error('Error al eliminar miembro:', error);
        res.status(500).json({
            error: 'Error al eliminar miembro',
            mensaje: error.message,
        });
    }
};

module.exports = {
    crearPizarra,
    obtenerPizarras,
    obtenerPizarraPorId,
    actualizarPizarra,
    eliminarPizarra,
    agregarMiembro,
    eliminarMiembro,
};
