const { pool } = require('../config/baseDatos');
const bcrypt = require('bcrypt');

class Usuario {
    // Crear un nuevo usuario
    static async crear({ nombre, email, password }) {
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = `
      INSERT INTO usuarios (nombre, email, password, fecha_creacion)
      VALUES ($1, $2, $3, NOW())
      RETURNING id, nombre, email, fecha_creacion
    `;

        const values = [nombre, email, hashedPassword];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Buscar usuario por email
    static async buscarPorEmail(email) {
        const query = 'SELECT * FROM usuarios WHERE email = $1';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }

    // Buscar usuario por ID
    static async buscarPorId(id) {
        const query = `
      SELECT id, nombre, email, fecha_creacion
      FROM usuarios
      WHERE id = $1
    `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Verificar contraseña
    static async verificarPassword(password, hashedPassword) {
        return await bcrypt.compare(password, hashedPassword);
    }

    // Actualizar usuario
    static async actualizar(id, { nombre, email }) {
        const query = `
      UPDATE usuarios
      SET nombre = COALESCE($1, nombre),
          email = COALESCE($2, email)
      WHERE id = $3
      RETURNING id, nombre, email, fecha_creacion
    `;

        const values = [nombre, email, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    // Eliminar usuario
    static async eliminar(id) {
        const query = 'DELETE FROM usuarios WHERE id = $1 RETURNING id';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Listar todos los usuarios
    static async listarTodos() {
        const query = `
      SELECT id, nombre, email, fecha_creacion
      FROM usuarios
      ORDER BY fecha_creacion DESC
    `;
        const result = await pool.query(query);
        return result.rows;
    }
}

module.exports = Usuario;
