const Paciente = require("../models/Paciente");

const PacienteService = {

    listar: () => {
        return new Promise((resolve, reject) => {
            Paciente.obtenerTodos((error, resultados) => {
                if (error) {
                    return reject(error);
                }
                resolve(resultados);
            });
        });
    },

    obtenerPorId: (id) => {
        return new Promise((resolve, reject) => {
            Paciente.obtenerPorId(id, (error, paciente) => {
                if (error) {
                    return reject(error);
                }
                if (!paciente) {
                    return reject(new Error("Paciente no encontrado."));
                }
                resolve(paciente);
            });
        });
    },

    crear: (nombre, telefono, correo, area, observaciones) => {
        return new Promise((resolve, reject) => {
            Paciente.crear(nombre, telefono, correo, area, observaciones, (error, resultado) => {
                if (error) {
                    return reject(error);
                }
                resolve(resultado);
            });
        });
    }

};

module.exports = PacienteService;