const jwtHelper = require('../../../common/jwtHelper');
const DomainException = require('../../../domain/exceptions/DomainException');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new DomainException('Acceso denegado. Token no proporcionado o formato invalido.', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwtHelper.verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof DomainException) {
      return next(error);
    }
    return next(new DomainException('Token invalido o expirado.', 401));
  }
};

module.exports = authMiddleware;