const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    titulo: { type: String, required: [true, 'El título es obligatorio'], trim: true },
    tipo: { type: String, required: true, enum: ['pelicula', 'serie', 'libro'] },
    estado: { type: String, required: true, enum: ['pendiente', 'viendo', 'terminado'], default: 'pendiente' },
    notas: { type: String, default: '', trim: true },
    imagen: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Media', mediaSchema);
