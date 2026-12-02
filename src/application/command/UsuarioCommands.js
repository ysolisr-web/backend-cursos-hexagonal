class CrearUsuarioCommand {
  constructor({ nombre, email, password, rol }) {
    this.nombre = nombre;
    this.email = email;
    this.password = password;
    this.rol = rol;
  }
}

class ActualizarUsuarioCommand {
  constructor({ id, nombre, email, password, rol }) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.password = password;
    this.rol = rol;
  }
}

class EliminarUsuarioCommand {
  constructor({ id }) {
    this.id = id;
  }
}

module.exports = {
  CrearUsuarioCommand,
  ActualizarUsuarioCommand,
  EliminarUsuarioCommand
};