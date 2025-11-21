-- Script de creación de base de datos para Pizarra Colaborativa
-- PostgreSQL

-- Eliminar tablas si existen (para desarrollo)
DROP TABLE IF EXISTS miembros_pizarra CASCADE;
DROP TABLE IF EXISTS notas CASCADE;
DROP TABLE IF EXISTS pizarras CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;

-- Tabla de usuarios
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de pizarras
CREATE TABLE pizarras (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(200) NOT NULL,
  descripcion TEXT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de notas
CREATE TABLE notas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  contenido TEXT,
  color VARCHAR(7) DEFAULT '#FFEB3B',
  posicion_x INTEGER DEFAULT 0,
  posicion_y INTEGER DEFAULT 0,
  pizarra_id INTEGER NOT NULL REFERENCES pizarras(id) ON DELETE CASCADE,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha_creacion TIMESTAMP DEFAULT NOW(),
  fecha_modificacion TIMESTAMP DEFAULT NOW()
);

-- Tabla de miembros de pizarra (relación muchos a muchos)
CREATE TABLE miembros_pizarra (
  id SERIAL PRIMARY KEY,
  pizarra_id INTEGER NOT NULL REFERENCES pizarras(id) ON DELETE CASCADE,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  rol VARCHAR(50) DEFAULT 'miembro' CHECK (rol IN ('propietario', 'editor', 'miembro')),
  fecha_union TIMESTAMP DEFAULT NOW(),
  UNIQUE(pizarra_id, usuario_id)
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_pizarras_usuario ON pizarras(usuario_id);
CREATE INDEX idx_notas_pizarra ON notas(pizarra_id);
CREATE INDEX idx_notas_usuario ON notas(usuario_id);
CREATE INDEX idx_miembros_pizarra ON miembros_pizarra(pizarra_id);
CREATE INDEX idx_miembros_usuario ON miembros_pizarra(usuario_id);

-- Comentarios en las tablas
COMMENT ON TABLE usuarios IS 'Tabla de usuarios del sistema';
COMMENT ON TABLE pizarras IS 'Tabla de pizarras colaborativas';
COMMENT ON TABLE notas IS 'Tabla de notas dentro de las pizarras';
COMMENT ON TABLE miembros_pizarra IS 'Tabla de relación entre usuarios y pizarras';

-- Comentarios en columnas importantes
COMMENT ON COLUMN usuarios.password IS 'Contraseña hasheada con bcrypt';
COMMENT ON COLUMN notas.color IS 'Color de la nota en formato hexadecimal';
COMMENT ON COLUMN notas.posicion_x IS 'Posición X de la nota en la pizarra';
COMMENT ON COLUMN notas.posicion_y IS 'Posición Y de la nota en la pizarra';
COMMENT ON COLUMN miembros_pizarra.rol IS 'Rol del usuario en la pizarra: propietario, editor o miembro';

-- Datos de ejemplo (opcional, comentar si no se desea)
-- INSERT INTO usuarios (nombre, email, password) VALUES 
-- ('Usuario Demo', 'demo@example.com', '$2b$10$XYZ...'); -- Password hasheado

COMMIT;


INSERT INTO usuarios (nombre, email, password) VALUES 
('Macarena Espinoza', 'maca.creates@gmail.com.com', '1234'),
('Adrián Rivas', 'adrian.rivas@email.com', '1234'),
('Francisco Godoy', 'francisco.godoy@email.com', '1234');


INSERT INTO pizarras (nombre, descripcion, usuario_id) VALUES 
('Pizarra Demo', 'Descripción de la pizarra demo', 1);

INSERT INTO notas (titulo, contenido, color, posicion_x, posicion_y, pizarra_id, usuario_id) VALUES 
('Nota Demo', 'Contenido de la nota demo', '#FFEB3B', 100, 100, 1, 1);

INSERT INTO miembros_pizarra (pizarra_id, usuario_id, rol) VALUES 
(1, 1, 'propietario'),
(1, 2, 'editor'),
(1, 3, 'miembro');
