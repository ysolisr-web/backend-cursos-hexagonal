const path = require('path');
const Usuario = require(path.join(process.cwd(), 'src', 'domain', 'models', 'Usuario'));

class UsuarioPersistenceMapper {
  static toDomain(doc) {
    if (!doc) return null;
    return new Usuario({
      id: doc._id.toString(),
      nombre: doc.nombre,
      email: doc.email,
      password: doc.password,
      rol: doc.rol
    });
  }

  static toDomainList(docs) {
    if (!docs) return [];
    return docs.map((doc) => this.toDomain(doc));
  }

  static toPersistence(usuario) {
    return {
      nombre: usuario.nombre,
      email: usuario.email,
      password: usuario.password,
      rol: usuario.rol
    };
  }
}

module.exports = UsuarioPersistenceMapper;