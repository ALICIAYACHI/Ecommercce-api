const express = require('express');
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const {
  validateCreate,
  validateUpdate,
} = require('../validators/productValidator');

// GET    /api/products         → Listar todos
// POST   /api/products         → Crear (con validación)
router.route('/')
  .get(getAllProducts)
  .post(validateCreate, createProduct);

// GET    /api/products/:id     → Obtener por ID
// PUT    /api/products/:id     → Actualizar (con validación)
// DELETE /api/products/:id     → Eliminar
router.route('/:id')
  .get(getProductById)
  .put(validateUpdate, updateProduct)
  .delete(deleteProduct);

module.exports = router;