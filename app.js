
const express = require("express");

// Crear la aplicación Express
const app = express();

// Permitir recibir información en formato JSON
app.use(express.json());
console.log("Rutas de usuarios cargadas correctamente");
// Importar las rutas de usuarios
const usuarioRoutes = require("./routes/usuarioRoutes");

// Registrar las rutas de usuarios
app.use("/api/usuarios", usuarioRoutes);

// Crear una ruta de prueba
app.get("/", (req, res) => {
    res.send("¡Nuestra API está funcionando!");
});

// Exportar la aplicación
module.exports = app;
const pacienteRoutes = require("./routes/PacienteRoutes");
app.use("/api/pacientes", pacienteRoutes);