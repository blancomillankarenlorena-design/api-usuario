
const express = require("express");
const router = express.Router();

// Importar el controlador y los middlewares
const UsuarioController = require("../controllers/usuarioController");
const validarUsuario = require("../middlewares/validarUsuario");
const validarLogin = require("../middlewares/validarLogin");

// Endpoint para registrar usuarios
router.post(
    "/registro",
    validarUsuario,
    UsuarioController.registrar
);

// Endpoint para iniciar sesión
router.post(
    "/login",
    validarLogin,
    UsuarioController.iniciarSesion
);

// Exportar las rutas
module.exports = router;
