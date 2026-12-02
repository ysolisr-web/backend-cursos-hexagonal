const UsuarioUseCase = require('../usecases/UsuarioUseCase');
const Usuario = require('../../domain/models/Usuario');
const UsuarioAppMapper = require('../mappers/UsuarioAppMapper');
const DomainException = require('../../domain/exceptions/DomainException');
const passwordHelper = require('../../common/passwordHelper');

class UsuarioService extends UsuarioUseCase {
  constructor(usuarioRepository) {
    super();
    this.usuarioRepository = usuarioRepository;
  }

  async registrarUsuario(crearUsuarioCommand) {
    const usuarioDomain = new Usuario({
      nombre: crearUsuarioCommand.nombre,
      email: crearUsuarioCommand.email,
      password: crearUsuarioCommand.password,
      rol: crearUsuarioCommand.rol
    });

    const existente = await this.usuarioRepository.findByEmail(usuarioDomain.email);
    if (existente) {
      throw new DomainException('Ya existe un usuario registrado con ese correo electronico.', 409);
    }

    usuarioDomain.password = await passwordHelper.hash(usuarioDomain.password);
    const usuarioGuardado = await this.usuarioRepository.save(usuarioDomain);

    return UsuarioAppMapper.toResponse(usuarioGuardado);
  }

  async obtenerUsuarioPorId(obtenerUsuarioQuery) {
    const usuario = await this.usuarioRepository.findById(obtenerUsuarioQuery.id);
    if (!usuario) {
      throw new DomainException('Usuario no encontrado.', 404);
    }
    return UsuarioAppMapper.toResponse(usuario);
  }

  async listarUsuarios() {
    const usuarios = await this.usuarioRepository.findAll();
    return UsuarioAppMapper.toResponseList(usuarios);
  }

  async actualizarUsuario(actualizarUsuarioCommand) {
    const usuarioActual = await this.usuarioRepository.findById(actualizarUsuarioCommand.id);
    if (!usuarioActual) {
      throw new DomainException('Usuario no encontrado.', 404);
    }

    const usuarioValidado = new Usuario({
      id: actualizarUsuarioCommand.id,
      nombre: actualizarUsuarioCommand.nombre ?? usuarioActual.nombre,
      email: actualizarUsuarioCommand.email ?? usuarioActual.email,
      password: actualizarUsuarioCommand.password || 'placeholder123',
      rol: actualizarUsuarioCommand.rol ?? usuarioActual.rol
    });

    if (usuarioValidado.email !== usuarioActual.email) {
      const emailOcupado = await this.usuarioRepository.findByEmail(usuarioValidado.email);
      if (emailOcupado) {
        throw new DomainException('El nuevo correo electronico ya esta en uso.', 409);
      }
    }

    const datosActualizar = {
      nombre: usuarioValidado.nombre,
      email: usuarioValidado.email,
      rol: usuarioValidado.rol
    };

    if (actualizarUsuarioCommand.password) {
      datosActualizar.password = await passwordHelper.hash(actualizarUsuarioCommand.password);
    }

    const usuarioActualizado = await this.usuarioRepository.update(actualizarUsuarioCommand.id, datosActualizar);
    return UsuarioAppMapper.toResponse(usuarioActualizado);
  }

  async eliminarUsuario(eliminarUsuarioCommand) {
    const usuario = await this.usuarioRepository.findById(eliminarUsuarioCommand.id);
    if (!usuario) {
      throw new DomainException('Usuario no encontrado.', 404);
    }
    await this.usuarioRepository.delete(eliminarUsuarioCommand.id);
    return { mensaje: 'Usuario eliminado correctamente.' };
  }
}

module.exports = UsuarioService;