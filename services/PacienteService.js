const Paciente = require("../models/Paciente");

const NO_ENCONTRADO = "Paciente no encontrado.";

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
                    return reject(new Error(NO_ENCONTRADO));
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
    },

    actualizar: (id, nombre, telefono, correo, area, observaciones) => {
        return new Promise((resolve, reject) => {
            Paciente.actualizar(id, nombre, telefono, correo, area, observaciones, (error, resultado) => {
                if (error) {
                    return reject(error);
                }
                if (resultado.affectedRows === 0) {
                    return reject(new Error(NO_ENCONTRADO));
                }
                resolve(resultado);
            });
        });
    },

    actualizarParcial: (id, datos) => {
        return new Promise((resolve, reject) => {
            Paciente.actualizarParcial(id, datos, (error, resultado) => {
                if (error) {
                    return reject(error);
                }
                if (resultado.affectedRows === 0) {
                    return reject(new Error(NO_ENCONTRADO));
                }
                resolve(resultado);
            });
        });
    },

    eliminar: (id) => {
        return new Promise((resolve, reject) => {
            Paciente.eliminar(id, (error, resultado) => {
                if (error) {
                    return reject(error);
                }
                if (resultado.affectedRows === 0) {
                    return reject(new Error(NO_ENCONTRADO));
                }
                resolve(resultado);
            });
        });
    }

};

module.exports = PacienteService;