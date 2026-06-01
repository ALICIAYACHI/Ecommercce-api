require('dotenv').config();
const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ─────────────────────────────────────────────
// Middlewares globales
// ─────────────────────────────────────────────
app.use(cors());                          // Habilitar CORS
app.use(express.json());                  // Parsear JSON
app.use(express.urlencoded({ extended: true })); // Parsear URL-encoded
app.use(logger);                          // Logging de requests

// ─────────────────────────────────────────────
// Rutas
// ─────────────────────────────────────────────

// Ruta raíz - info de la API
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🛒 Ecommerce API - Express.js + PostgreSQL',
    version: '1.0.0',
    endpoints: {
      products: {
        'GET /api/products':       'Listar todos los productos',
        'GET /api/products/:id':   'Obtener producto por ID',
        'POST /api/products':      'Crear producto (imagen automática)',
        'PUT /api/products/:id':   'Actualizar producto',
        'DELETE /api/products/:id':'Eliminar producto',
      },
    },
  });
});

// Rutas de productos
app.use('/api/products', productRoutes);

// ─────────────────────────────────────────────
// Manejo de errores (siempre al final)
// ─────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─────────────────────────────────────────────
// Iniciar servidor
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📦 Entorno: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;