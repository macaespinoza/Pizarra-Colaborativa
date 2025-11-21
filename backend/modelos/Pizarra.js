const { pool } = require('../config/baseDatos');

class Pizarra {
    // Crear una nueva pizarra
    static async crear({ nombre, descripcion, usuario_id }) {
        const client = await pool.connect();

        try {
            await client.query('BEGIN');

            // Crear la pizarra
            const queryPizarra = `
        INSERT INTO pizarras (nombre, descripcion, usuario_id, fecha_creacion)
        VALUES ($1, $2, $3, NOW())
        RETURNING *
      `;
            const resultPizarra = await client.query(queryPizarra, [nombre, descripcion, usuario_id]);
            const pizarra = resultPizarra.rows[0];

            // Agregar al creador como miembro con rol 'propietario'
            const queryMiembro = `
        INSERT INTO miembros_pizarra (pizarra_id, usuario_id, rol, fecha_union)
        VALUES ($1, $2, 'propietario', NOW())
      `;
            await client.query(queryMiembro, [pizarra.id, usuario_id]);

            await client.query('COMMIT');
            return pizarra;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    // Buscar pizarra por ID
    static async buscarPorId(id) {
        const query = `
      SELECT p.*, u.nombre as creador_nombre, u.email as creador_email
      FROM pizarras p
      JOIN usuarios u ON p.usuario_id = u.id
      WHERE p.id = $1
    `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Listar pizarras de un usuario
    static async listarPorUsuario(usuario_id) {
        const query = `
      SELECT DISTINCT p.*, u.nombre as creador_nombre,
             mp.rol as mi_rol
      FROM pizarras p
      JOIN usuarios u ON p.usuario_id = u.id
      JOIN miembros_pizarra mp ON p.id = mp.pizarra_id
      WHERE mp.usuario_id = $1
      ORDER BY p.fecha_creacion DESC
    `;
        const result = await pool.query(query, [usuario_id]);
        return result.rows;
    }

    // Actualizar pizarra
    static async actualizar(id, { nombre, descripcion }) {
        const query = `
      UPDATE pizarras
      SET nombre = COALESCE($1, nombre),
          descripcion = COALESCE($2, descripcion)
      WHERE id = $3
      RETURNING *
    `;
        const values = [nombre, descripcion, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Eliminar pizarra
    static async eliminar(id) {
        const query = 'DELETE FROM pizarras WHERE id = $1 RETURNING id';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Verificar si un usuario es miembro de una pizarra
    static async esMiembro(pizarra_id, usuario_id) {
        const query = `
      SELECT rol FROM miembros_pizarra
      WHERE pizarra_id = $1 AND usuario_id = $2
    `;
        const result = await pool.query(query, [pizarra_id, usuario_id]);
        return result.rows[0];
    }

    // Obtener miembros de una pizarra
    static async obtenerMiembros(pizarra_id) {
        const query = `
      SELECT u.id, u.nombre, u.email, mp.rol, mp.fecha_union
      FROM miembros_pizarra mp
      JOIN usuarios u ON mp.usuario_id = u.id
      WHERE mp.pizarra_id = $1
      ORDER BY mp.fecha_union ASC
    `;
        const result = await pool.query(query, [pizarra_id]);
        return result.rows;
    }
}

module.exports = Pizarra;
