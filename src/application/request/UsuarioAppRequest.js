class UsuarioAppRequest {
  constructor({ nombre, email, password, rol }) {
    this.nombre = nombre;
    this.email = email;
    this.password = password;
    this.rol = rol;
  }
}

module.exports = UsuarioAppRequest;