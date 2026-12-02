require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const connectDB = require('./adapters/out/persistence/mongodb/config/database');
const swaggerDocument = require('./entrypoints/docs/swaggerConfig');
const errorHandlerMiddleware = require('./entrypoints/http/middlewares/errorHandlerMiddleware');

// Adaptadores de salida (Persistencia)
const UsuarioMongoAdapter = require('./adapters/out/persistence/mongodb/adapters/UsuarioMongoAdapter');
const CursoMongoAdapter = require('./adapters/out/persistence/mongodb/adapters/CursoMongoAdapter');

// Servicios de aplicacion (Casos de uso)
const AuthService = require('./application/services/AuthService');
const UsuarioService = require('./application/services/UsuarioService');
const CursoService = require('./application/services/CursoService');

// Controladores HTTP
const AuthController = require('./entrypoints/http/controllers/AuthController');
const UsuarioController = require('./entrypoints/http/controllers/UsuarioController');
const CursoController = require('./entrypoints/http/controllers/CursoController');

// Rutas HTTP
const createAuthRouter = require('./entrypoints/http/routes/authRoutes');
const createUsuarioRouter = require('./entrypoints/http/routes/usuarioRoutes');
const createCursoRouter = require('./entrypoints/http/routes/cursoRoutes');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Inyeccion de dependencias (Hexagonal Wiring)
const usuarioRepository = new UsuarioMongoAdapter();
const cursoRepository = new CursoMongoAdapter();

const authService = new AuthService(usuarioRepository);
const usuarioService = new UsuarioService(usuarioRepository);
const cursoService = new CursoService(cursoRepository);

const authController = new AuthController(authService);
const usuarioController = new UsuarioController(usuarioService);
const cursoController = new CursoController(cursoService);

// Documentacion Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Endpoints de la API
app.use('/api/auth', createAuthRouter(authController));
app.use('/api/usuarios', createUsuarioRouter(usuarioController));
app.use('/api/cursos', createCursoRouter(cursoController));

// Ruta base de verificacion
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Gestion de Cursos (Caso 28) funcionando correctamente',
    documentacion: '/api-docs'
  });
});

// Middleware global de errores
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Documentacion Swagger disponible en http://localhost:${PORT}/api-docs`);
  });
});