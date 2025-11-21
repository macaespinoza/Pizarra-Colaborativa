const Nota = require('../modelos/Nota');
const Pizarra = require('../modelos/Pizarra');
const { obtenerIO } = require('../config/socket');

// Crear nota
const crearNota = async (req, res) => {
    try {
        const { titulo, contenido, color, posicion_x, posicion_y, pizarra_id } = req.body;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea miembro de la pizarra
        const esMiembro = await Pizarra.esMiembro(pizarra_id, usuario_id);
        if (!esMiembro) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes acceso a esta pizarra',
            });
        }

        const nuevaNota = await Nota.crear({
            titulo,
            contenido,
            color,
            posicion_x,
            posicion_y,
            pizarra_id,
            usuario_id,
        });

        // Emitir evento de Socket.io
        try {
            const io = obtenerIO();
            io.to(`pizarra_${pizarra_id}`).emit('nota_creada', nuevaNota);
        } catch (socketError) {
            console.log('Socket.io no disponible aún');
        }

        res.status(201).json({
            mensaje: 'Nota creada exitosamente',
            nota: nuevaNota,
        });
    } catch (error) {
        console.error('Error al crear nota:', error);
        res.status(500).json({
            error: 'Error al crear nota',
            mensaje: error.message,
        });
    }
};

// Obtener notas de una pizarra
const obtenerNotas = async (req, res) => {
    try {
        const { pizarraId } = req.params;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario sea miembro de la pizarra
        const esMiembro = await Pizarra.esMiembro(pizarraId, usuario_id);
        if (!esMiembro) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes acceso a esta pizarra',
            });
        }

        const notas = await Nota.listarPorPizarra(pizarraId);

        res.json({
            notas,
            total: notas.length,
        });
    } catch (error) {
        console.error('Error al obtener notas:', error);
        res.status(500).json({
            error: 'Error al obtener notas',
            mensaje: error.message,
        });
    }
};

// Obtener nota por ID
const obtenerNotaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        const nota = await Nota.buscarPorId(id);

        if (!nota) {
            return res.status(404).json({
                error: 'Nota no encontrada',
            });
        }

        // Verificar que el usuario sea miembro de la pizarra
        const esMiembro = await Pizarra.esMiembro(nota.pizarra_id, usuario_id);
        if (!esMiembro) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes acceso a esta nota',
            });
        }

        res.json({
            nota,
        });
    } catch (error) {
        console.error('Error al obtener nota:', error);
        res.status(500).json({
            error: 'Error al obtener nota',
            mensaje: error.message,
        });
    }
};

// Actualizar nota
const actualizarNota = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, contenido, color, posicion_x, posicion_y } = req.body;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario pueda modificar la nota
        const puedeModificar = await Nota.puedeModificar(id, usuario_id);
        if (!puedeModificar) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes permiso para modificar esta nota',
            });
        }

        const notaActualizada = await Nota.actualizar(id, {
            titulo,
            contenido,
            color,
            posicion_x,
            posicion_y,
        });

        if (!notaActualizada) {
            return res.status(404).json({
                error: 'Nota no encontrada',
            });
        }

        // Emitir evento de Socket.io
        try {
            const io = obtenerIO();
            io.to(`pizarra_${notaActualizada.pizarra_id}`).emit('nota_actualizada', notaActualizada);
        } catch (socketError) {
            console.log('Socket.io no disponible');
        }

        res.json({
            mensaje: 'Nota actualizada exitosamente',
            nota: notaActualizada,
        });
    } catch (error) {
        console.error('Error al actualizar nota:', error);
        res.status(500).json({
            error: 'Error al actualizar nota',
            mensaje: error.message,
        });
    }
};

// Actualizar posición de nota
const actualizarPosicion = async (req, res) => {
    try {
        const { id } = req.params;
        const { posicion_x, posicion_y } = req.body;
        const usuario_id = req.usuario.id;

        // Verificar que el usuario pueda modificar la nota
        const puedeModificar = await Nota.puedeModificar(id, usuario_id);
        if (!puedeModificar) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes permiso para modificar esta nota',
            });
        }

        const notaActualizada = await Nota.actualizarPosicion(id, {
            posicion_x,
            posicion_y,
        });

        if (!notaActualizada) {
            return res.status(404).json({
                error: 'Nota no encontrada',
            });
        }

        // Emitir evento de Socket.io
        try {
            const io = obtenerIO();
            io.to(`pizarra_${notaActualizada.pizarra_id}`).emit('nota_movida', {
                id: notaActualizada.id,
                posicion_x: notaActualizada.posicion_x,
                posicion_y: notaActualizada.posicion_y,
            });
        } catch (socketError) {
            console.log('Socket.io no disponible');
        }

        res.json({
            mensaje: 'Posición actualizada exitosamente',
            nota: notaActualizada,
        });
    } catch (error) {
        console.error('Error al actualizar posición:', error);
        res.status(500).json({
            error: 'Error al actualizar posición',
            mensaje: error.message,
        });
    }
};

// Eliminar nota
const eliminarNota = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        // Obtener la nota primero para saber la pizarra
        const nota = await Nota.buscarPorId(id);
        if (!nota) {
            return res.status(404).json({
                error: 'Nota no encontrada',
            });
        }

        // Verificar que el usuario pueda modificar la nota
        const puedeModificar = await Nota.puedeModificar(id, usuario_id);
        if (!puedeModificar) {
            return res.status(403).json({
                error: 'Acceso denegado',
                mensaje: 'No tienes permiso para eliminar esta nota',
            });
        }

        await Nota.eliminar(id);

        // Emitir evento de Socket.io
        try {
            const io = obtenerIO();
            io.to(`pizarra_${nota.pizarra_id}`).emit('nota_eliminada', { id });
        } catch (socketError) {
            console.log('Socket.io no disponible');
        }

        res.json({
            mensaje: 'Nota eliminada exitosamente',
        });
    } catch (error) {
        console.error('Error al eliminar nota:', error);
        res.status(500).json({
            error: 'Error al eliminar nota',
            mensaje: error.message,
        });
    }
};

module.exports = {
    crearNota,
    obtenerNotas,
    obtenerNotaPorId,
    actualizarNota,
    actualizarPosicion,
    eliminarNota,
};
