
const connection = require("../../config/database");

// Modelo encargado de las operaciones de usuarios
const Usuario = {

    // Buscar un usuario por su correo electrónico
    buscarPorCorreo: (correo, callback) => {
        const sql = "SELECT * FROM usuarios WHERE correo = ?";

        connection.query(sql, [correo], (error, resultados) => {
            if (error) {
                return callback(error, null);
            }

            callback(null, resultados[0]);
        });
    },

    // Registrar un nuevo usuario
    registrar: (nombre, correo, passwordHash, callback) => {
        const sql = `
            INSERT INTO usuarios (nombre, correo, password_hash)
            VALUES (?, ?, ?)
        `;

        connection.query(
            sql,
            [nombre, correo, passwordHash],
            (error, resultado) => {
                if (error) {
                    return callback(error, null);
                }

                callback(null, resultado);
            }
        );
    }

};

// Permitir utilizar el modelo en otros archivos
module.exports = Usuario;
