const validarPaciente = (req, res, next) => {
    const { nombre, correo, area } = req.body || {};

    // Nombre y área son obligatorios
    if (!nombre || !area) {
        return res.status(400).json({
            error: "El nombre y el área son obligatorios."
        });
    }

    // El correo es opcional, pero si viene debe tener formato válido
    if (correo) {
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formatoCorreo.test(correo)) {
            return res.status(400).json({
                error: "El correo electrónico no tiene un formato válido."
            });
        }
    }

    next();
};

module.exports = validarPaciente;