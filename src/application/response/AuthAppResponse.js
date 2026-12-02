class AuthAppResponse {
  constructor({ token, usuario }) {
    this.token = token;
    this.usuario = usuario;
  }
}

module.exports = AuthAppResponse;