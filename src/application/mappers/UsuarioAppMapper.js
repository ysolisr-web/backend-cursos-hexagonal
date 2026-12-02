const UsuarioAppResponse = require('../response/UsuarioAppResponse');

class UsuarioAppMapper {
  static toResponse(usuarioDomain) {
    if (!usuarioDomain) return null;
    return new UsuarioAppResponse({
      id: usuarioDomain.id,
      nombre: usuarioDomain.nombre,
      email: usuarioDomain.email,
      rol: usuarioDomain.rol
    });
  }

  static toResponseList(usuariosDomain) {
    return usuariosDomain.map((u) => this.toResponse(u));
  }
}

module.exports = UsuarioAppMapper;