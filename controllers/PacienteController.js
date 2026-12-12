const PacienteService = require("../services/PacienteService");

const PacienteController = {

    listar: async (req, res) => {
        try {
            const pacientes = await PacienteService.listar();
            return res.status(200).json(pacientes);
        } catch (error) {
            console.error("Error al listar pacientes:", error);
            return res.status(500).json({
                error: "Ocurrió un error al consultar los pacientes."
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const paciente = await PacienteService.obtenerPorId(req.params.id);
            return res.status(200).json(paciente);
        } catch (error) {
            if (error.message === "Paciente no encontrado.") {
                return res.status(404).json({ error: error.message });
            }
            console.error("Error al consultar paciente:", error);
            return res.status(500).json({
                error: "Ocurrió un error al consultar el paciente."
            });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre, telefono, correo, area, observaciones } = req.body;
            const resultado = await PacienteService.crear(
                nombre, telefono, correo, area, observaciones
            );
            return res.status(201).json({
                mensaje: "Paciente registrado correctamente.",
                id: resultado.insertId
            });
        } catch (error) {
            console.error("Error al registrar paciente:", error);
            return res.status(500).json({
                error: "Ocurrió un error al registrar el paciente."
            });
        }
    }

};

module.exports = PacienteController;