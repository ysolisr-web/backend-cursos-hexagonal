const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');

const createCursoRouter = (cursoController) => {
  const router = express.Router();

  // Todas las rutas del CRUD de Cursos requieren token JWT valido
  router.post('/', authMiddleware, cursoController.crear);
  router.get('/', authMiddleware, cursoController.listar);
  router.get('/:id', authMiddleware, cursoController.obtenerPorId);
  router.put('/:id', authMiddleware, cursoController.actualizar);
  router.delete('/:id', authMiddleware, cursoController.eliminar);

  return router;
};

module.exports = createCursoRouter;