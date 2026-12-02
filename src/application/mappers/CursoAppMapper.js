const CursoAppResponse = require('../response/CursoAppResponse');

class CursoAppMapper {
  static toResponse(cursoDomain) {
    if (!cursoDomain) return null;
    return new CursoAppResponse({
      id: cursoDomain.id,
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
  }

  static toResponseList(cursosDomain) {
    return cursosDomain.map((c) => this.toResponse(c));
  }
}

module.exports = CursoAppMapper;