const express = require('express');

const createAuthRouter = (authController) => {
  const router = express.Router();
  router.post('/login', authController.login);
  return router;
};

module.exports = createAuthRouter;