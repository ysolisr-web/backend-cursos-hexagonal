class UsuarioRepositoryPort {
  async save(usuario) {
    throw new Error('Metodo save() no implementado');
  }
  async findById(id) {
    throw new Error('Metodo findById() no implementado');
  }
  async findByEmail(email) {
    throw new Error('Metodo findByEmail() no implementado');
  }
  async findAll() {
    throw new Error('Metodo findAll() no implementado');
  }
  async update(id, usuarioData) {
    throw new Error('Metodo update() no implementado');
  }
  async delete(id) {
    throw new Error('Metodo delete() no implementado');
  }
}

module.exports = UsuarioRepositoryPort;