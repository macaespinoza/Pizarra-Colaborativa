const { pool } = require('../config/baseDatos');

class Nota {
    // Crear una nueva nota
    static async crear({ titulo, contenido, color, posicion_x, posicion_y, pizarra_id, usuario_id }) {
        const query = `
      INSERT INTO notas (titulo, contenido, color, posicion_x, posicion_y, pizarra_id, usuario_id, fecha_creacion)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING *
    `;

        const values = [titulo, contenido, color || '#FFEB3B', posicion_x || 0, posicion_y || 0, pizarra_id, usuario_id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Buscar nota por ID
    static async buscarPorId(id) {
        const query = `
      SELECT n.*, u.nombre as creador_nombre
      FROM notas n
      JOIN usuarios u ON n.usuario_id = u.id
      WHERE n.id = $1
    `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Listar notas de una pizarra
    static async listarPorPizarra(pizarra_id) {
        const query = `
      SELECT n.*, u.nombre as creador_nombre, u.email as creador_email
      FROM notas n
      JOIN usuarios u ON n.usuario_id = u.id
      WHERE n.pizarra_id = $1
      ORDER BY n.fecha_creacion DESC
    `;
        const result = await pool.query(query, [pizarra_id]);
        return result.rows;
    }

    // Actualizar nota
    static async actualizar(id, { titulo, contenido, color, posicion_x, posicion_y }) {
        const query = `
      UPDATE notas
      SET titulo = COALESCE($1, titulo),
          contenido = COALESCE($2, contenido),
          color = COALESCE($3, color),
          posicion_x = COALESCE($4, posicion_x),
          posicion_y = COALESCE($5, posicion_y),
          fecha_modificacion = NOW()
      WHERE id = $6
      RETURNING *
    `;

        const values = [titulo, contenido, color, posicion_x, posicion_y, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Actualizar posición de la nota
    static async actualizarPosicion(id, { posicion_x, posicion_y }) {
        const query = `
      UPDATE notas
      SET posicion_x = $1,
          posicion_y = $2,
          fecha_modificacion = NOW()
      WHERE id = $3
      RETURNING *
    `;

        const values = [posicion_x, posicion_y, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Eliminar nota
    static async eliminar(id) {
        const query = 'DELETE FROM notas WHERE id = $1 RETURNING id';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Verificar si un usuario puede modificar una nota
    static async puedeModificar(nota_id, usuario_id) {
        const query = `
      SELECT n.id
      FROM notas n
      JOIN miembros_pizarra mp ON n.pizarra_id = mp.pizarra_id
      WHERE n.id = $1 AND mp.usuario_id = $2
    `;
        const result = await pool.query(query, [nota_id, usuario_id]);
        return result.rows.length > 0;
    }
}

module.exports = Nota;
