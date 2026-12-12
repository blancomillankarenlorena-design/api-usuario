const express = require("express");
const router = express.Router();

const PacienteController = require("../controllers/PacienteController");
const validarPaciente = require("../middlewares/validarPaciente");
const validarPacienteParcial = require("../middlewares/validarPacienteParcial");

router.get("/", PacienteController.listar);
router.get("/:id", PacienteController.obtenerPorId);
router.post("/", validarPaciente, PacienteController.crear);
router.put("/:id", validarPaciente, PacienteController.actualizar);
router.patch("/:id", validarPacienteParcial, PacienteController.actualizarParcial);
router.delete("/:id", PacienteController.eliminar);

module.exports = router;