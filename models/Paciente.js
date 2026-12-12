const db = require("../config/database");

// Columnas que se permiten modificar
const CAMPOS_PERMITIDOS = ["nombre", "telefono", "correo", "area", "observaciones"];

const Paciente = {

    obtenerTodos: (callback) => {
        db.query("SELECT * FROM pacientes", callback);
    },

    obtenerPorId: (id, callback) => {
        db.query("SELECT * FROM pacientes WHERE id = ?", [id], (error, resultados) => {
            if (error) {
                return callback(error, null);
            }
            callback(null, resultados[0]);
        });
    },

    crear: (nombre, telefono, correo, area, observaciones, callback) => {
        const sql = `
            INSERT INTO pacientes (nombre, telefono, correo, area, observaciones)
            VALUES (?, ?, ?, ?, ?)
        `;
        db.query(sql, [nombre, telefono, correo, area, observaciones], callback);
    },

    // PUT: reemplaza todos los datos del paciente
    actualizar: (id, nombre, telefono, correo, area, observaciones, callback) => {
        const sql = `
            UPDATE pacientes
            SET nombre = ?, telefono = ?, correo = ?, area = ?, observaciones = ?
            WHERE id = ?
        `;
        db.query(sql, [nombre, telefono, correo, area, observaciones, id], callback);
    },

    // PATCH: modifica solo los campos que lleguen
    actualizarParcial: (id, datos, callback) => {
        const campos = Object.keys(datos).filter((c) => CAMPOS_PERMITIDOS.includes(c));
        const asignaciones = campos.map((c) => `${c} = ?`).join(", ");
        const valores = campos.map((c) => datos[c]);

        db.query(`UPDATE pacientes SET ${asignaciones} WHERE id = ?`, [...valores, id], callback);
    },

    eliminar: (id, callback) => {
        db.query("DELETE FROM pacientes WHERE id = ?", [id], callback);
    }

};

module.exports = Paciente;