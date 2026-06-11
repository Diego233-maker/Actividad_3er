const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const verifyToken = require('../middleware/auth.middleware'); // Tu candado de seguridad

// Protegemos las rutas inyectando verifyToken antes de ejecutar la acción
router.post('/', verifyToken, taskController.createTask);
router.get('/', verifyToken, taskController.getTasks);

module.exports = router;