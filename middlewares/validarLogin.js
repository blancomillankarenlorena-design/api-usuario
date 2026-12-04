const validarLogin = (req, res, next) => {
    const { correo, password } = req.body;

    // Comprobar que los campos estén completos
    if (!correo || !password) {
        return res.status(400).json({
            error: "El correo y la contraseña son obligatorios."
        });
    }

    // Comprobar el formato del correo
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
        return res.status(400).json({
            error: "El correo electrónico no tiene un formato válido."
        });
    }

    // Continuar con el inicio de sesión
    next();
};

module.exports = validarLogin;