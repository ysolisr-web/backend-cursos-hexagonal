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
        summary: 'Registrar un nuevo usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nombre', 'email', 'password'],
                properties: {
                  nombre: { type: 'string', example: 'Yoiner' },
                  email: { type: 'string', example: 'yoiner@correo.com' },
                  password: { type: 'string', example: '123456' },
                  rol: { type: 'string', enum: ['ADMIN', 'USER'], example: 'ADMIN' }
                }
              }
            }
          }
        },
        responses: {
          201: { description: 'Usuario creado exitosamente' },
          400: { description: 'Datos invalidos' },
          409: { description: 'El correo ya existe' }
        }
      },
      get: {
        tags: ['Usuarios'],
        summary: 'Listar todos los usuarios',
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Lista de usuarios' },
          401: { description: 'No autorizado' }
        }
      }
    },
    '/api/usuarios/{id}': {
      get: {
        tags: ['Usuarios'],
        summary: 'Obtener usuario por ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Usuario encontrado' }, 404: { description: 'No encontrado' } }
      },
      put: {
        tags: ['Usuarios'],
        summary: 'Actualizar usuario',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nombre: { type: 'string' },
                  email: { type: 'string' },
                  password: { type: 'string' },
                  rol: { type: 'string', enum: ['ADMIN', 'USER'] }
                }
              }
            }
          }
        },
        responses: { 200: { description: 'Usuario actualizado' } }
      },
      delete: {
        tags: ['Usuarios'],
        summary: 'Eliminar usuario',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Usuario eliminado' } }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Autenticacion'],
        summary: 'Iniciar sesion y obtener token JWT',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'yoiner@correo.com' },
                  password: { type: 'string', example: '123456' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Login exitoso con token JWT' },
          401: { description: 'Credenciales invalidas' }
        }
      }
    },
    '/api/cursos': {
      post: {
        tags: ['Cursos'],
        summary: 'Crear un nuevo curso',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: [
                  'nombre', 'precio', 'horas', 'nivel', 'profesor', 'institucion',
                  'fechaInscripcionInicio', 'fechaInscripcionFin', 'fechaInicio',
                  'fechaCierre', 'numAlumnos', 'modalidad'
                ],
                properties: {
                  nombre: { type: 'string', example: 'Desarrollo Web Backend' },
                  precio: { type: 'number', example: 150000 },
                  horas: { type: 'number', example: 40 },
                  nivel: { type: 'string', enum: ['Basico', 'Intermedio', 'Avanzado'], example: 'Intermedio' },
                  profesor: { type: 'string', example: 'Carlos Perez' },
                  institucion: { type: 'string', example: 'Universidad de Cartagena' },
                  fechaInscripcionInicio: { type: 'string', format: 'date', example: '2026-12-01' },
                  fechaInscripcionFin: { type: 'string', format: 'date', example: '2026-12-10' },
                  fechaInicio: { type: 'string', format: 'date', example: '2026-12-12' },
                  fechaCierre: { type: 'string', format: 'date', example: '2027-01-30' },
                  numAlumnos: { type: 'number', example: 30 },
                  modalidad: { type: 'string', enum: ['Presencial', 'Virtual', 'Hibrida'], example: 'Virtual' },
                  descripcion: { type: 'string', example: 'Curso practico de Node.js y arquitectura hexagonal' }
                }
              }
            }
          }
        },
        responses: { 201: { description: 'Curso creado' }, 400: { description: 'Error de validacion' } }
      },
      get: {
        tags: ['Cursos'],
        summary: 'Listar todos los cursos',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Lista de cursos' } }
      }
    },
    '/api/cursos/{id}': {
      get: {
        tags: ['Cursos'],
        summary: 'Obtener curso por ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Curso encontrado' }, 404: { description: 'No encontrado' } }
      },
      put: {
        tags: ['Cursos'],
        summary: 'Actualizar curso',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nombre: { type: 'string' },
                  precio: { type: 'number' },
                  horas: { type: 'number' },
                  nivel: { type: 'string', enum: ['Basico', 'Intermedio', 'Avanzado'] },
                  profesor: { type: 'string' },
                  institucion: { type: 'string' },
                  fechaInscripcionInicio: { type: 'string', format: 'date' },
                  fechaInscripcionFin: { type: 'string', format: 'date' },
                  fechaInicio: { type: 'string', format: 'date' },
                  fechaCierre: { type: 'string', format: 'date' },
                  numAlumnos: { type: 'number' },
                  modalidad: { type: 'string', enum: ['Presencial', 'Virtual', 'Hibrida'] },
                  descripcion: { type: 'string' }
                }
              }
            }
          }
        },
        responses: { 200: { description: 'Curso actualizado' } }
      },
      delete: {
        tags: ['Cursos'],
        summary: 'Eliminar curso',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Curso eliminado' } }
      }
    }
  }
};

module.exports = swaggerDocument;
