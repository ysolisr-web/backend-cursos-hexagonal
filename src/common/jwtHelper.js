const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'clave_secreta_super_segura_cursos_2026';

const jwtHelper = {
  generateToken(payload) {
    return jwt.sign(payload, SECRET_KEY, { expiresIn: '4h' });
  },

  verifyToken(token) {
    return jwt.verify(token, SECRET_KEY);
  }
};

module.exports = jwtHelper;