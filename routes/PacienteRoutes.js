const express = require("express");
const router = express.Router();

const PacienteController = require("../controllers/PacienteController");
const validarPaciente = require("../middlewares/validarPaciente");

// GET /api/pacientes
router.get("/", PacienteController.listar);

// GET /api/pacientes/:id
router.get("/:id", PacienteController.obtenerPorId);

// POST /api/pacientes
router.post("/", validarPaciente, PacienteController.crear);

module.exports = router;