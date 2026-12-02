class CursoRepositoryPort {
  async save(curso) {
    throw new Error('Metodo save() no implementado');
  }
  async findById(id) {
    throw new Error('Metodo findById() no implementado');
  }
  async findAll() {
    throw new Error('Metodo findAll() no implementado');
  }
  async update(id, cursoData) {
    throw new Error('Metodo update() no implementado');
  }
  async delete(id) {
    throw new Error('Metodo delete() no implementado');
  }
}

module.exports = CursoRepositoryPort;