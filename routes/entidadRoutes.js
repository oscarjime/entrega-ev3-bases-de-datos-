const express = require('express');
const router = express.Router();
const { crearEntidad, crearUsuario, obtenerEntidadesConUsuarios } = require('../controllers/entidadController');

// Definicion de Endpoints
router.post('/usuarios', crearUsuario); // Ruta para crear usuarios de prueba
router.post('/entidades', crearEntidad); // Requerimiento POST
router.get('/entidades-detalles', obtenerEntidadesConUsuarios); // Requerimiento GET ($lookup)

module.exports = router;