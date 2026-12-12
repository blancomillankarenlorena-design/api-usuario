const PacienteService = require("../services/PacienteService");

const NO_ENCONTRADO = "Paciente no encontrado.";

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
            if (error.message === NO_ENCONTRADO) {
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
    },

    actualizar: async (req, res) => {
        try {
            const { nombre, telefono, correo, area, observaciones } = req.body;
            await PacienteService.actualizar(
                req.params.id, nombre, telefono, correo, area, observaciones
            );
            return res.status(200).json({
                mensaje: "Paciente actualizado correctamente."
            });
        } catch (error) {
            if (error.message === NO_ENCONTRADO) {
                return res.status(404).json({ error: error.message });
            }
            console.error("Error al actualizar paciente:", error);
            return res.status(500).json({
                error: "Ocurrió un error al actualizar el paciente."
            });
        }
    },

    actualizarParcial: async (req, res) => {
        try {
            await PacienteService.actualizarParcial(req.params.id, req.body);
            return res.status(200).json({
                mensaje: "Paciente actualizado parcialmente."
            });
        } catch (error) {
            if (error.message === NO_ENCONTRADO) {
                return res.status(404).json({ error: error.message });
            }
            console.error("Error al actualizar paciente:", error);
            return res.status(500).json({
                error: "Ocurrió un error al actualizar el paciente."
            });
        }
    },

    eliminar: async (req, res) => {
        try {
            await PacienteService.eliminar(req.params.id);
            return res.status(200).json({
                mensaje: "Paciente eliminado correctamente."
            });
        } catch (error) {
            if (error.message === NO_ENCONTRADO) {
                return res.status(404).json({ error: error.message });
            }
            console.error("Error al eliminar paciente:", error);
            return res.status(500).json({
                error: "Ocurrió un error al eliminar el paciente."
            });
        }
    }

};

module.exports = PacienteController;