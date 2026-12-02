const express = require('express');
const router = express.Router();
const { registrarUsuario, loginUsuario, obtenerPerfil, actualizarPerfil, eliminarUsuario } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/register', registrarUsuario);
router.post('/login', loginUsuario);
router.get('/perfil', protect, obtenerPerfil);
router.put('/perfil', protect, actualizarPerfil);
router.delete('/perfil', protect, eliminarUsuario);

module.exports = router;
