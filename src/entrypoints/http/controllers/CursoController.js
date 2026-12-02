const {
  CrearCursoCommand,
  ActualizarCursoCommand,
  EliminarCursoCommand
} = require('../../../application/command/CursoCommands');
const { ObtenerCursoPorIdQuery } = require('../../../application/queries/CursoQueries');

class CursoController {
  constructor(cursoService) {
    this.cursoService = cursoService;
    this.crear = this.crear.bind(this);
    this.obtenerPorId = this.obtenerPorId.bind(this);
    this.listar = this.listar.bind(this);
    this.actualizar = this.actualizar.bind(this);
    this.eliminar = this.eliminar.bind(this);
  }

  async crear(req, res, next) {
    try {
      const command = new CrearCursoCommand({
        ...req.body,
        creadorId: req.user.id
      });
      const curso = await this.cursoService.crearCurso(command);
      return res.status(201).json(curso);
    } catch (error) {
      next(error);
    }
  }

  async obtenerPorId(req, res, next) {
    try {
      const query = new ObtenerCursoPorIdQuery({ id: req.params.id });
      const curso = await this.cursoService.obtenerCursoPorId(query);
      return res.status(200).json(curso);
    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const cursos = await this.cursoService.listarCursos();
      return res.status(200).json(cursos);
    } catch (error) {
      next(error);
    }
  }

  async actualizar(req, res, next) {
    try {
      const command = new ActualizarCursoCommand({ id: req.params.id, ...req.body });
      const curso = await this.cursoService.actualizarCurso(command);
      return res.status(200).json(curso);
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const command = new EliminarCursoCommand({ id: req.params.id });
      const resultado = await this.cursoService.eliminarCurso(command);
      return res.status(200).json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CursoController;