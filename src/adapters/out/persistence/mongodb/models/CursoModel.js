const mongoose = require('mongoose');

const cursoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
    horas: { type: Number, required: true, min: 1 },
    nivel: { type: String, required: true },
    profesor: { type: String, required: true, trim: true },
    institucion: { type: String, required: true, trim: true },
    fechaInscripcionInicio: { type: Date, required: true },
    fechaInscripcionFin: { type: Date, required: true },
    fechaInicio: { type: Date, required: true },
    fechaCierre: { type: Date, required: true },
    numAlumnos: { type: Number, required: true, min: 1 },
    modalidad: { type: String, required: true },
    descripcion: { type: String, default: '' },
    creadorId: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Curso', cursoSchema);