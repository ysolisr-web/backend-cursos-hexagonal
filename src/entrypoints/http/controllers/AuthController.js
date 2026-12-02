const { LoginCommand } = require('../../../application/command/AuthCommands');

class AuthController {
  constructor(authService) {
    this.authService = authService;
    this.login = this.login.bind(this);
  }

  async login(req, res, next) {
    try {
      const command = new LoginCommand(req.body);
      const resultado = await this.authService.login(command);
      return res.status(200).json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;