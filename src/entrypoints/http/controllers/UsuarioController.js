const {
  CrearUsuarioCommand,
  ActualizarUsuarioCommand,
  EliminarUsuarioCommand
} = require('../../../application/command/UsuarioCommands');
const { ObtenerUsuarioPorIdQuery } = require('../../../application/queries/UsuarioQueries');

class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
    this.registrar = this.registrar.bind(this);
    this.obtenerPorId = this.obtenerPorId.bind(this);
    this.listar = this.listar.bind(this);
    this.actualizar = this.actualizar.bind(this);
    this.eliminar = this.eliminar.bind(this);
  }

  async registrar(req, res, next) {
    try {
      const command = new CrearUsuarioCommand(req.body);
      const usuario = await this.usuarioService.registrarUsuario(command);
      return res.status(201).json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async obtenerPorId(req, res, next) {
    try {
      const query = new ObtenerUsuarioPorIdQuery({ id: req.params.id });
      const usuario = await this.usuarioService.obtenerUsuarioPorId(query);
      return res.status(200).json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const usuarios = await this.usuarioService.listarUsuarios();
      return res.status(200).json(usuarios);
    } catch (error) {
      next(error);
    }
  }

  async actualizar(req, res, next) {
    try {
      const command = new ActualizarUsuarioCommand({ id: req.params.id, ...req.body });
      const usuario = await this.usuarioService.actualizarUsuario(command);
      return res.status(200).json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const command = new EliminarUsuarioCommand({ id: req.params.id });
      const resultado = await this.usuarioService.eliminarUsuario(command);
      return res.status(200).json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UsuarioController;