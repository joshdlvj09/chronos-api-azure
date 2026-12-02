const asyncHandler = require('express-async-handler');
const Media = require('../models/mediaModel');

const obtenerMedia = asyncHandler(async (req, res) => {
  const filtro = { usuario: req.usuario._id };
  if (req.query.tipo) filtro.tipo = req.query.tipo;
  if (req.query.estado) filtro.estado = req.query.estado;
  const media = await Media.find(filtro).sort({ createdAt: -1 });
  res.json(media);
});

const obtenerMediaPorId = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) { res.status(404); throw new Error('Contenido no encontrado'); }
  if (media.usuario.toString() !== req.usuario._id.toString()) { res.status(403); throw new Error('No autorizado'); }
  res.json(media);
});

const crearMedia = asyncHandler(async (req, res) => {
  const { titulo, tipo, estado, notas, imagen } = req.body;
  if (!titulo || !tipo || !estado) { res.status(400); throw new Error('Título, tipo y estado son obligatorios'); }
  const media = await Media.create({ usuario: req.usuario._id, titulo, tipo, estado, notas: notas || '', imagen: imagen || '' });
  res.status(201).json(media);
});

const actualizarMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) { res.status(404); throw new Error('Contenido no encontrado'); }
  if (media.usuario.toString() !== req.usuario._id.toString()) { res.status(403); throw new Error('No autorizado'); }
  const mediaActualizada = await Media.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.json(mediaActualizada);
});

const eliminarMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) { res.status(404); throw new Error('Contenido no encontrado'); }
  if (media.usuario.toString() !== req.usuario._id.toString()) { res.status(403); throw new Error('No autorizado'); }
  await media.deleteOne();
  res.json({ mensaje: 'Contenido eliminado exitosamente' });
});

module.exports = { obtenerMedia, obtenerMediaPorId, crearMedia, actualizarMedia, eliminarMedia };
