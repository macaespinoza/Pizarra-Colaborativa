const Nota = require('../modelos/Nota');
const { obtenerIO } = require('../config/socket');

// Configurar eventos de Socket.io para notas
const configurarEventosNota = () => {
    const io = obtenerIO();

    io.on('connection', (socket) => {
        // Evento: Actualizar nota en tiempo real
        socket.on('actualizar_nota', async (data) => {
            try {
                const { id, titulo, contenido, color } = data;
                const usuario_id = socket.userId;

                // Verificar permisos
                const puedeModificar = await Nota.puedeModificar(id, usuario_id);
                if (!puedeModificar) {
                    socket.emit('error', { mensaje: 'No tienes permiso para modificar esta nota' });
                    return;
                }

                // Actualizar nota
                const notaActualizada = await Nota.actualizar(id, {
                    titulo,
                    contenido,
                    color,
                });

                // Emitir a todos en la pizarra
                io.to(`pizarra_${notaActualizada.pizarra_id}`).emit('nota_actualizada', notaActualizada);
            } catch (error) {
                console.error('Error al actualizar nota:', error);
                socket.emit('error', { mensaje: 'Error al actualizar nota' });
            }
        });

        // Evento: Mover nota
        socket.on('mover_nota', async (data) => {
            try {
                const { id, posicion_x, posicion_y } = data;
                const usuario_id = socket.userId;

                // Verificar permisos
                const puedeModificar = await Nota.puedeModificar(id, usuario_id);
                if (!puedeModificar) {
                    socket.emit('error', { mensaje: 'No tienes permiso para mover esta nota' });
                    return;
                }

                // Actualizar posición
                const notaActualizada = await Nota.actualizarPosicion(id, {
                    posicion_x,
                    posicion_y,
                });

                // Emitir a todos en la pizarra
                io.to(`pizarra_${notaActualizada.pizarra_id}`).emit('nota_movida', {
                    id: notaActualizada.id,
                    posicion_x: notaActualizada.posicion_x,
                    posicion_y: notaActualizada.posicion_y,
                });
            } catch (error) {
                console.error('Error al mover nota:', error);
                socket.emit('error', { mensaje: 'Error al mover nota' });
            }
        });

        // Evento: Eliminar nota
        socket.on('eliminar_nota', async (data) => {
            try {
                const { id } = data;
                const usuario_id = socket.userId;

                // Obtener la nota primero
                const nota = await Nota.buscarPorId(id);
                if (!nota) {
                    socket.emit('error', { mensaje: 'Nota no encontrada' });
                    return;
                }

                // Verificar permisos
                const puedeModificar = await Nota.puedeModificar(id, usuario_id);
                if (!puedeModificar) {
                    socket.emit('error', { mensaje: 'No tienes permiso para eliminar esta nota' });
                    return;
                }

                // Eliminar nota
                await Nota.eliminar(id);

                // Emitir a todos en la pizarra
                io.to(`pizarra_${nota.pizarra_id}`).emit('nota_eliminada', { id });
            } catch (error) {
                console.error('Error al eliminar nota:', error);
                socket.emit('error', { mensaje: 'Error al eliminar nota' });
            }
        });
    });
};

module.exports = {
    configurarEventosNota,
};
