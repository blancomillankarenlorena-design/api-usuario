
const validarUsuario = (req, res, next) => {

    // Obtener los datos enviados en la solicitud
    const { nombre, correo, password } = req.body;

    // Comprobar que todos los campos estén completos
    if (!nombre || !correo || !password) {
        return res.status(400).json({
            error: "Todos los campos son obligatorios."
        });
    }

    // Comprobar que el correo tenga un formato válido
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
        return res.status(400).json({
            error: "El correo electrónico no tiene un formato válido."
        });
    }

    // Comprobar que la contraseña tenga mínimo 8 caracteres
    if (password.length < 8) {
        return res.status(400).json({
            error: "La contraseña debe tener al menos 8 caracteres."
        });
    }

    // Continuar con el siguiente paso de la solicitud
    next();
};

// Exportar el middleware
module.exports = validarUsuario;
