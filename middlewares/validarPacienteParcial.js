const validarPacienteParcial = (req, res, next) => {
    const datos = req.body || {};
    const permitidos = ["nombre", "telefono", "correo", "area", "observaciones"];
    const enviados = Object.keys(datos).filter((c) => permitidos.includes(c));

    // Debe venir al menos un campo válido
    if (enviados.length === 0) {
        return res.status(400).json({
            error: "Debes enviar al menos un campo para actualizar."
        });
    }

    // Nombre y área, si vienen, no pueden estar vacíos
    if (("nombre" in datos && !datos.nombre) || ("area" in datos && !datos.area)) {
        return res.status(400).json({
            error: "El nombre y el área no pueden estar vacíos."
        });
    }

    // El correo, si viene, debe tener formato válido
    if (datos.correo) {
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formatoCorreo.test(datos.correo)) {
            return res.status(400).json({
                error: "El correo electrónico no tiene un formato válido."
            });
        }
    }

    next();
};

module.exports = validarPacienteParcial;