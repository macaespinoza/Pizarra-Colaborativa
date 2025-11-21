// Validar email
const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Validar contraseña (mínimo 6 caracteres)
const validarPassword = (password) => {
    return password && password.length >= 6;
};

// Validar que un campo no esté vacío
const validarCampoRequerido = (campo) => {
    return campo && campo.trim().length > 0;
};

// Validar longitud mínima
const validarLongitudMinima = (campo, minimo) => {
    return campo && campo.length >= minimo;
};

// Validar longitud máxima
const validarLongitudMaxima = (campo, maximo) => {
    return campo && campo.length <= maximo;
};

// Validar que sea un número
const validarNumero = (valor) => {
    return !isNaN(valor) && isFinite(valor);
};

// Validar que sea un ID válido (número positivo)
const validarId = (id) => {
    const numero = parseInt(id);
    return !isNaN(numero) && numero > 0;
};

// Validar color hexadecimal
const validarColorHex = (color) => {
    const regex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return regex.test(color);
};

// Validar rol de miembro
const validarRol = (rol) => {
    const rolesValidos = ['propietario', 'editor', 'miembro'];
    return rolesValidos.includes(rol);
};

module.exports = {
    validarEmail,
    validarPassword,
    validarCampoRequerido,
    validarLongitudMinima,
    validarLongitudMaxima,
    validarNumero,
    validarId,
    validarColorHex,
    validarRol,
};
