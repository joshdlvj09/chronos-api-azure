const express = require('express');
const router = express.Router();
const { obtenerMedia, obtenerMediaPorId, crearMedia, actualizarMedia, eliminarMedia } = require('../controllers/mediaController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, obtenerMedia);
router.get('/:id', protect, obtenerMediaPorId);
router.post('/', protect, crearMedia);
router.put('/:id', protect, actualizarMedia);
router.delete('/:id', protect, eliminarMedia);

module.exports = router;
