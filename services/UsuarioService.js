
const Usuario = require("../models/models/usuario");
const bcrypt = require("bcrypt");

// Servicio encargado de la lógica del registro de usuarios
const UsuarioService = {

    registrar: (nombre, correo, password) => {
        return new Promise((resolve, reject) => {

            // Comprobar si el correo ya está registrado
            Usuario.buscarPorCorreo(correo, (error, usuarioExistente) => {

                if (error) {
                    return reject(error);
                }

                if (usuarioExistente) {
                    return reject(new Error("Este correo ya está registrado."));
                }

                // Proteger la contraseña antes de guardarla
                bcrypt.hash(password, 10, (error, passwordHash) => {

                    if (error) {
                        return reject(error);
                    }

                    // Guardar el usuario con la contraseña protegida
                    Usuario.registrar(
                        nombre,
                        correo,
                        passwordHash,
                        (error, resultado) => {

                            if (error) {
                                return reject(error);
                            }

                            resolve(resultado);
                        }
                    );
                });
            });
        });
    }

};

    // Iniciar sesión de un usuario
    iniciarSesion: (correo, password) => {
        return new Promise((resolve, reject) => {

            // Buscar al usuario por su correo
            Usuario.buscarPorCorreo(correo, (error, usuario) => {

                if (error) {
                    return reject(error);
                }

                // Comprobar si el usuario existe
                if (!usuario) {
                    return reject(new Error("Credenciales incorrectas."));
                }

                // Comparar la contraseña con el hash almacenado
                bcrypt.compare(password, usuario.password_hash, (error, coincide) => {

                    if (error) {
                        return reject(error);
                    }

                    // Comprobar si la contraseña es correcta
                    if (!coincide) {
                        return reject(new Error("Credenciales incorrectas."));
                    }

                    // Devolver los datos del usuario
                    resolve({
                        id: usuario.id,
                        nombre: usuario.nombre,
                        correo: usuario.correo
                    });
                });
            });
        });
    }

// Exportar el servicio
module.exports = UsuarioService;
