const db = require("../config/database");

const Paciente = {

    // Obtener todos los pacientes
    obtenerTodos: (callback) => {
        db.query("SELECT * FROM pacientes", callback);
    },

    // Obtener un paciente por su id
    obtenerPorId: (id, callback) => {
        db.query("SELECT * FROM pacientes WHERE id = ?", [id], (error, resultados) => {
            if (error) {
                return callback(error, null);
            }
            callback(null, resultados[0]);
        });
    },

    // Registrar un paciente nuevo
    crear: (nombre, telefono, correo, area, observaciones, callback) => {
        const sql = `
            INSERT INTO pacientes (nombre, telefono, correo, area, observaciones)
            VALUES (?, ?, ?, ?, ?)
        `;
        db.query(sql, [nombre, telefono, correo, area, observaciones], callback);
    }

};

module.exports = Paciente;