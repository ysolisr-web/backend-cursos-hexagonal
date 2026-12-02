const DomainException = require('../../../domain/exceptions/DomainException');

const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof DomainException) {
    return res.status(err.statusCode).json({
      error: err.name,
      mensaje: err.message
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      error: 'IdInvalido',
      mensaje: 'El identificador proporcionado no tiene un formato valido.'
    });
  }

  console.error('Error inesperado:', err);
  return res.status(500).json({
    error: 'InternalServerError',
    mensaje: 'Ocurrio un error interno en el servidor.'
  });
};

module.exports = errorHandlerMiddleware;