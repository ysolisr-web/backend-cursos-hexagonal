const CursoRepositoryPort = require('../../../../../domain/ports/CursoRepositoryPort');
const CursoModel = require('../models/CursoModel');
const CursoPersistenceMapper = require('../mappers/CursoPersistenceMapper');

class CursoMongoAdapter extends CursoRepositoryPort {
  async save(cursoDomain) {
    const nuevoCurso = new CursoModel({
      nombre: cursoDomain.nombre,
      precio: cursoDomain.precio,
      horas: cursoDomain.horas,
      nivel: cursoDomain.nivel,
      profesor: cursoDomain.profesor,
      institucion: cursoDomain.institucion,
      fechaInscripcionInicio: cursoDomain.fechaInscripcionInicio,
      fechaInscripcionFin: cursoDomain.fechaInscripcionFin,
      fechaInicio: cursoDomain.fechaInicio,
      fechaCierre: cursoDomain.fechaCierre,
      numAlumnos: cursoDomain.numAlumnos,
      modalidad: cursoDomain.modalidad,
      descripcion: cursoDomain.descripcion,
      creadorId: cursoDomain.creadorId
    });
    const guardado = await nuevoCurso.save();
    return CursoPersistenceMapper.toDomain(guardado);
  }

  async findById(id) {
    const doc = await CursoModel.findById(id);
    return CursoPersistenceMapper.toDomain(doc);
  }

  async findAll() {
    const docs = await CursoModel.find();
    return CursoPersistenceMapper.toDomainList(docs);
  }

  async update(id, cursoData) {
    const actualizado = await CursoModel.findByIdAndUpdate(id, cursoData, { new: true });
    return CursoPersistenceMapper.toDomain(actualizado);
  }

  async delete(id) {
    await CursoModel.findByIdAndDelete(id);
  }
}

module.exports = CursoMongoAdapter;