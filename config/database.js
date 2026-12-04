
const mysql = require("mysql2");

// Configuración de la conexión con MySQL
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "aftercare"
});

// Comprobar la conexión
connection.connect((error) => {
    if (error) {
        console.error("Error al conectar con MySQL:", error.message);
        return;
    }

    console.log("Conexión exitosa con la base de datos aftercare.");
});

// Exportar la conexión para utilizarla en otros archivos
module.exports = connection;
