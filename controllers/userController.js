const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const generarToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const registrarUsuario = asyncHandler(async (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) { res.status(400); throw new Error('Por favor completa todos los campos'); }
  const usuarioExiste = await User.findOne({ email });
  if (usuarioExiste) { res.status(400); throw new Error('El email ya está registrado'); }
  const usuario = await User.create({ nombre, email, password });
  if (usuario) {
    res.status(201).json({ _id: usuario._id, nombre: usuario.nombre, email: usuario.email, token: generarToken(usuario._id) });
  } else { res.status(400); throw new Error('Datos de usuario inválidos'); }
});

const loginUsuario = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const usuario = await User.findOne({ email });
  if (usuario && (await usuario.matchPassword(password))) {
    res.json({ _id: usuario._id, nombre: usuario.nombre, email: usuario.email, token: generarToken(usuario._id) });
  } else { res.status(401); throw new Error('Email o contraseña incorrectos'); }
});

const obtenerPerfil = asyncHandler(async (req, res) => {
  const usuario = await User.findById(req.usuario._id).select('-password');
  if (usuario) { res.json(usuario); } else { res.status(404); throw new Error('Usuario no encontrado'); }
});

const actualizarPerfil = asyncHandler(async (req, res) => {
  const usuario = await User.findById(req.usuario._id);
  if (!usuario) { res.status(404); throw new Error('Usuario no encontrado'); }
  usuario.nombre = req.body.nombre || usuario.nombre;
  usuario.email = req.body.email || usuario.email;
  usuario.fotoPerfil = req.body.fotoPerfil || usuario.fotoPerfil;
  if (req.body.password) usuario.password = req.body.password;
  const u = await usuario.save();
  res.json({ _id: u._id, nombre: u.nombre, email: u.email, fotoPerfil: u.fotoPerfil, token: generarToken(u._id) });
});

const eliminarUsuario = asyncHandler(async (req, res) => {
  const usuario = await User.findById(req.usuario._id);
  if (!usuario) { res.status(404); throw new Error('Usuario no encontrado'); }
  await usuario.deleteOne();
  res.json({ mensaje: 'Cuenta eliminada exitosamente' });
});

module.exports = { registrarUsuario, loginUsuario, obtenerPerfil, actualizarPerfil, eliminarUsuario };
