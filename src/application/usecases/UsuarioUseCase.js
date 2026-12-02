class UsuarioUseCase {
  async registrarUsuario(crearUsuarioCommand) {
    throw new Error('Metodo registrarUsuario() no implementado');
  }
  async obtenerUsuarioPorId(obtenerUsuarioQuery) {
    throw new Error('Metodo obtenerUsuarioPorId() no implementado');
  }
  async listarUsuarios() {
    throw new Error('Metodo listarUsuarios() no implementado');
  }
  async actualizarUsuario(actualizarUsuarioCommand) {
    throw new Error('Metodo actualizarUsuario() no implementado');
  }
  async eliminarUsuario(eliminarUsuarioCommand) {
    throw new Error('Metodo eliminarUsuario() no implementado');
  }
}

module.exports = UsuarioUseCase;