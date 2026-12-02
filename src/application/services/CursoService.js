const CursoUseCase = require('../usecases/CursoUseCase');
const Curso = require('../../domain/models/Curso');
const CursoAppMapper = require('../mappers/CursoAppMapper');
const DomainException = require('../../domain/exceptions/DomainException');

class CursoService extends CursoUseCase {
  constructor(cursoRepository) {
    super();
    this.cursoRepository = cursoRepository;
  }

  async crearCurso(crearCursoCommand) {
    const cursoDomain = new Curso(crearCursoCommand);
    const cursoGuardado = await this.cursoRepository.save(cursoDomain);
    return CursoAppMapper.toResponse(cursoGuardado);
  }

  async obtenerCursoPorId(obtenerCursoQuery) {
    const curso = await this.cursoRepository.findById(obtenerCursoQuery.id);
    if (!curso) {
      throw new DomainException('Curso no encontrado.', 404);
    }
    return CursoAppMapper.toResponse(curso);
  }

  async listarCursos() {
    const cursos = await this.cursoRepository.findAll();
    return CursoAppMapper.toResponseList(cursos);
  }

  async actualizarCurso(actualizarCursoCommand) {
    const cursoActual = await this.cursoRepository.findById(actualizarCursoCommand.id);
    if (!cursoActual) {
      throw new DomainException('Curso no encontrado.', 404);
    }

    const cursoValidado = new Curso({
      id: actualizarCursoCommand.id,
      nombre: actualizarCursoCommand.nombre ?? cursoActual.nombre,
      precio: actualizarCursoCommand.precio ?? cursoActual.precio,
      horas: actualizarCursoCommand.horas ?? cursoActual.horas,
      nivel: actualizarCursoCommand.nivel ?? cursoActual.nivel,
      profesor: actualizarCursoCommand.profesor ?? cursoActual.profesor,
      institucion: actualizarCursoCommand.institucion ?? cursoActual.institucion,
      fechaInscripcionInicio: actualizarCursoCommand.fechaInscripcionInicio ?? cursoActual.fechaInscripcionInicio,
      fechaInscripcionFin: actualizarCursoCommand.fechaInscripcionFin ?? cursoActual.fechaInscripcionFin,
      fechaInicio: actualizarCursoCommand.fechaInicio ?? cursoActual.fechaInicio,
      fechaCierre: actualizarCursoCommand.fechaCierre ?? cursoActual.fechaCierre,
      numAlumnos: actualizarCursoCommand.numAlumnos ?? cursoActual.numAlumnos,
      modalidad: actualizarCursoCommand.modalidad ?? cursoActual.modalidad,
      descripcion: actualizarCursoCommand.descripcion ?? cursoActual.descripcion,
      creadorId: cursoActual.creadorId
    });

    const cursoActualizado = await this.cursoRepository.update(actualizarCursoCommand.id, cursoValidado);
    return CursoAppMapper.toResponse(cursoActualizado);
  }

  async eliminarCurso(eliminarCursoCommand) {
    const curso = await this.cursoRepository.findById(eliminarCursoCommand.id);
    if (!curso) {
      throw new DomainException('Curso no encontrado.', 404);
    }
    await this.cursoRepository.delete(eliminarCursoCommand.id);
    return { mensaje: 'Curso eliminado correctamente.' };
  }
}

module.exports = CursoService;