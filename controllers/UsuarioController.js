
const UsuarioService = require("../services/UsuarioService");

// Controlador encargado de recibir las solicitudes de usuarios
const UsuarioController = {

    // Registrar un nuevo usuario
    registrar: async (req, res) => {
        try {
            const { nombre, correo, password } = req.body;

            const resultado = await UsuarioService.registrar(
                nombre,
                correo,
                password
            );

            return res.status(201).json({
                mensaje: "Usuario registrado correctamente.",
                id: resultado.insertId
            });

        } catch (error) {

            if (error.message === "Este correo ya está registrado.") {
                return res.status(409).json({
                    error: error.message
                });
            }

            console.error("Error al registrar usuario:", error);

            return res.status(500).json({
                error: "Ocurrió un error al registrar el usuario."
            });
        }
    },

    // Iniciar sesión de un usuario
    iniciarSesion: async (req, res) => {
        try {
            const { correo, password } = req.body;

            const usuario = await UsuarioService.iniciarSesion(
                correo,
                password
            );

            return res.status(200).json({
                mensaje: "Inicio de sesión exitoso.",
                usuario: usuario
            });

        } catch (error) {

            if (error.message === "Credenciales incorrectas.") {
                return res.status(401).json({
                    error: error.message
                });
            }

            console.error("Error al iniciar sesión:", error);

            return res.status(500).json({
                error: "Ocurrió un error al iniciar sesión."
            });
        }
    }

};

// Exportar el controlador
module.exports = UsuarioController;
