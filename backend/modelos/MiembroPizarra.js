const { pool } = require('../config/baseDatos');

class MiembroPizarra {
    // Agregar un miembro a una pizarra
    static async agregar({ pizarra_id, usuario_id, rol = 'miembro' }) {
        const query = `
      INSERT INTO miembros_pizarra (pizarra_id, usuario_id, rol, fecha_union)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
    `;

        const values = [pizarra_id, usuario_id, rol];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Buscar miembro específico
    static async buscar(pizarra_id, usuario_id) {
        const query = `
      SELECT mp.*, u.nombre, u.email
      FROM miembros_pizarra mp
      JOIN usuarios u ON mp.usuario_id = u.id
      WHERE mp.pizarra_id = $1 AND mp.usuario_id = $2
    `;
        const result = await pool.query(query, [pizarra_id, usuario_id]);
        return result.rows[0];
    }

    // Listar miembros de una pizarra
    static async listarPorPizarra(pizarra_id) {
        const query = `
      SELECT mp.*, u.nombre, u.email
      FROM miembros_pizarra mp
      JOIN usuarios u ON mp.usuario_id = u.id
      WHERE mp.pizarra_id = $1
      ORDER BY mp.fecha_union ASC
    `;
        const result = await pool.query(query, [pizarra_id]);
        return result.rows;
    }

    // Actualizar rol de un miembro
    static async actualizarRol(pizarra_id, usuario_id, rol) {
        const query = `
      UPDATE miembros_pizarra
      SET rol = $1
      WHERE pizarra_id = $2 AND usuario_id = $3
      RETURNING *
    `;

        const values = [rol, pizarra_id, usuario_id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Eliminar un miembro de una pizarra
    static async eliminar(pizarra_id, usuario_id) {
        const query = `
      DELETE FROM miembros_pizarra
      WHERE pizarra_id = $1 AND usuario_id = $2
      RETURNING *
    `;
        const result = await pool.query(query, [pizarra_id, usuario_id]);
        return result.rows[0];
    }

    // Verificar si un usuario es propietario
    static async esPropietario(pizarra_id, usuario_id) {
        const query = `
      SELECT * FROM miembros_pizarra
      WHERE pizarra_id = $1 AND usuario_id = $2 AND rol = 'propietario'
    `;
        const result = await pool.query(query, [pizarra_id, usuario_id]);
        return result.rows.length > 0;
    }

    // Contar miembros de una pizarra
    static async contarMiembros(pizarra_id) {
        const query = `
      SELECT COUNT(*) as total
      FROM miembros_pizarra
      WHERE pizarra_id = $1
    `;
        const result = await pool.query(query, [pizarra_id]);
        return parseInt(result.rows[0].total);
    }
}

module.exports = MiembroPizarra;
