const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');

const createUsuarioRouter = (usuarioController) => {
  const router = express.Router();

  // Ruta publica para registrar usuarios (incluyendo el primer usuario)
  router.post('/', usuarioController.registrar);

  // Rutas protegidas con JWT
  router.get('/', authMiddleware, usuarioController.listar);
  router.get('/:id', authMiddleware, usuarioController.obtenerPorId);
  router.put('/:id', authMiddleware, usuarioController.actualizar);
  router.delete('/:id', authMiddleware, usuarioController.eliminar);

  return router;
};

module.exports = createUsuarioRouter;