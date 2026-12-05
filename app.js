// Aplicación Express: middlewares globales, rutas /api y manejo de errores.
import express from 'express';
import cors from 'cors';
import session from 'express-session';
import router from './src/routes/index.js';
import { manejarErrores, rutaNoEncontrada } from './src/middlewares/errores.js';

const app = express();
const esProduccion = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

// Necesario en Vercel para que Express confíe en el proxy HTTPS y envíe cookies seguras.
if (esProduccion) {
  app.set('trust proxy', 1);
}

// Origen permitido del frontend.
const origenes = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : 'http://localhost:5173';

// CORS debe permitir el envío de cookies.
app.use(cors({ origin: origenes, credentials: true }));
app.use(express.json({ limit: '1mb' }));

// Configuración de sesiones.
app.use(session({
  name: 'sid',
  secret: process.env.SESSION_SECRET || 'clave-desarrollo-cambiar-antes-de-produccion',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: esProduccion,
    sameSite: esProduccion ? 'none' : 'lax',
    maxAge: 1000 * 60 * 60 * 2, // 2 horas
  },
}));

// Ruta raíz de verificación rápida.
app.get('/', (_req, res) => {
  res.json({ ok: true, mensaje: 'API operativa' });
});

// Rutas de la API.
app.use('/api', router);
app.use(rutaNoEncontrada);
app.use(manejarErrores);

export default app;