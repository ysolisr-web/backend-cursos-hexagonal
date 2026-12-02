const UsuarioRepositoryPort = require('../../../../../domain/ports/UsuarioRepositoryPort');
const UsuarioModel = require('../models/UsuarioModel');
const UsuarioPersistenceMapper = require('../mappers/UsuarioPersistenceMapper');

class UsuarioMongoAdapter extends UsuarioRepositoryPort {
  async save(usuarioDomain) {
    const nuevoUsuario = new UsuarioModel({
      nombre: usuarioDomain.nombre,
      email: usuarioDomain.email,
      password: usuarioDomain.password,
      rol: usuarioDomain.rol
    });
    const guardado = await nuevoUsuario.save();
    return UsuarioPersistenceMapper.toDomain(guardado);
  }

  async findById(id) {
    const doc = await UsuarioModel.findById(id);
    return UsuarioPersistenceMapper.toDomain(doc);
  }

  async findByEmail(email) {
    const doc = await UsuarioModel.findOne({ email: email.toLowerCase() });
    return UsuarioPersistenceMapper.toDomain(doc);
  }

  async findAll() {
    const docs = await UsuarioModel.find();
    return UsuarioPersistenceMapper.toDomainList(docs);
  }

  async update(id, usuarioData) {
    const actualizado = await UsuarioModel.findByIdAndUpdate(id, usuarioData, { new: true });
    return UsuarioPersistenceMapper.toDomain(actualizado);
  }

  async delete(id) {
    await UsuarioModel.findByIdAndDelete(id);
  }
}

module.exports = UsuarioMongoAdapter;