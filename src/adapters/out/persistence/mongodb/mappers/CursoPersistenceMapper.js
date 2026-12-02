const path = require('path');
const Curso = require(path.join(process.cwd(), 'src', 'domain', 'models', 'Curso'));

class CursoPersistenceMapper {
  static toDomain(doc) {
    if (!doc) return null;
    return new Curso({
      id: doc._id.toString(),
      nombre: doc.nombre,
      precio: doc.precio,
      horas: doc.horas,
      nivel: doc.nivel,
      profesor: doc.profesor,
      institucion: doc.institucion,
      fechaInscripcionInicio: doc.fechaInscripcionInicio,
      fechaInscripcionFin: doc.fechaInscripcionFin,
      fechaInicio: doc.fechaInicio,
      fechaCierre: doc.fechaCierre,
      numAlumnos: doc.numAlumnos,
      modalidad: doc.modalidad,
      descripcion: doc.descripcion,
      creadorId: doc.creadorId ? doc.creadorId.toString() : null
    });
  }

  static toDomainList(docs) {
    if (!docs) return [];
    return docs.map((doc) => this.toDomain(doc));
  }

  static toPersistence(curso) {
    return {
      nombre: curso.nombre,
      precio: curso.precio,
      horas: curso.horas,
      nivel: curso.nivel,
      profesor: curso.profesor,
      institucion: curso.institucion,
      fechaInscripcionInicio: curso.fechaInscripcionInicio,
      fechaInscripcionFin: curso.fechaInscripcionFin,
      fechaInicio: curso.fechaInicio,
      fechaCierre: curso.fechaCierre,
      numAlumnos: curso.numAlumnos,
      modalidad: curso.modalidad,
      descripcion: curso.descripcion,
      creadorId: curso.creadorId
    };
  }
}

module.exports = CursoPersistenceMapper;