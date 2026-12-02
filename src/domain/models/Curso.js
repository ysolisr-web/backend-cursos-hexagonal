class Curso {
  constructor({
    id,
    nombre,
    precio,
    horas,
    nivel,
    profesor,
    institucion,
    fechaInscripcionInicio,
    fechaInscripcionFin,
    fechaInicio,
    fechaCierre,
    numAlumnos,
    modalidad,
    descripcion,
    creadorId
  }) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.horas = horas;
    this.nivel = nivel;
    this.profesor = profesor;
    this.institucion = institucion;
    this.fechaInscripcionInicio = fechaInscripcionInicio;
    this.fechaInscripcionFin = fechaInscripcionFin;
    this.fechaInicio = fechaInicio;
    this.fechaCierre = fechaCierre;
    this.numAlumnos = numAlumnos;
    this.modalidad = modalidad;
    this.descripcion = descripcion;
    this.creadorId = creadorId;
  }
}

module.exports = Curso;