const AuthUseCase = require('../usecases/AuthUseCase');
const AuthAppResponse = require('../response/AuthAppResponse');
const UsuarioAppMapper = require('../mappers/UsuarioAppMapper');
const DomainException = require('../../domain/exceptions/DomainException');
const passwordHelper = require('../../common/passwordHelper');
const jwtHelper = require('../../common/jwtHelper');

class AuthService extends AuthUseCase {
  constructor(usuarioRepository) {
    super();
    this.usuarioRepository = usuarioRepository;
  }

  async login(loginCommand) {
    if (!loginCommand.email || !loginCommand.password) {
      throw new DomainException('Debe proporcionar correo electronico y contrasena.', 400);
    }

    const usuario = await this.usuarioRepository.findByEmail(loginCommand.email.trim().toLowerCase());
    if (!usuario) {
      throw new DomainException('Credenciales invalidas.', 401);
    }

    const passwordValida = await passwordHelper.compare(loginCommand.password, usuario.password);
    if (!passwordValida) {
      throw new DomainException('Credenciales invalidas.', 401);
    }

    const token = jwtHelper.generateToken({
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol
    });

    return new AuthAppResponse({
      token,
      usuario: UsuarioAppMapper.toResponse(usuario)
    });
  }
}

module.exports = AuthService;