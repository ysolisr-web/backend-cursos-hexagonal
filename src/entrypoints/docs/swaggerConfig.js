const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Gestion de Cursos - Caso 28',
    version: '1.0.0',
    description: 'API REST con Arquitectura Hexagonal, Express, MongoDB Atlas y JWT'
  },
  servers: [
    {
      url: 'https://backend-cursos-hexagonal.onrender.com',
      description: 'Servidor de produccion (Render)'
    },
    {
      url: 'http://localhost:3000',
      description: 'Servidor local'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths: {
    '/api/usuarios': {
      post: {
        tags: ['Usuarios'],
        summary: 'Registrar un nuevo usuario
