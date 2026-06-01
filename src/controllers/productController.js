const pool = require('../config/db');
const axios = require('axios');

// ─────────────────────────────────────────────
// Función helper: obtener imagen desde API externa
// Usa Lorem Picsum (no requiere API key)
// ─────────────────────────────────────────────
const getImageFromExternalAPI = async () => {
  try {
    // Genera un ID de imagen aleatorio entre 1 y 1000
    const randomId = Math.floor(Math.random() * 1000) + 1;
    // Lorem Picsum devuelve imágenes por ID
    const imageUrl = `https://picsum.photos/id/${randomId}/400/400`;

    // Verificar que la imagen existe haciendo una petición HEAD
    await axios.head(imageUrl, { timeout: 5000 });

    return imageUrl;
  } catch (error) {
    // Fallback: URL genérica si la API falla
    console.warn('⚠️  API externa no disponible, usando imagen por defecto');
    return `https://picsum.photos/400/400?random=${Date.now()}`;
  }
};

// ─────────────────────────────────────────────
// GET /api/products - Listar todos los productos
// ─────────────────────────────────────────────
const getAllProducts = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY created_at DESC'
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// GET /api/products/:id - Obtener producto por ID
// ─────────────────────────────────────────────
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error(`Producto con ID ${id} no encontrado`);
      error.status = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// POST /api/products - Crear producto
// ─────────────────────────────────────────────
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock } = req.body;

    // Consumir API externa para obtener imagen automáticamente
    console.log('🌐 Obteniendo imagen desde API externa...');
    const image_url = await getImageFromExternalAPI();
    console.log(`✅ Imagen obtenida: ${image_url}`);

    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, image_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, description || null, price, stock, image_url]
    );

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// PUT /api/products/:id - Actualizar producto
// ─────────────────────────────────────────────
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const fields = req.body;

    // Verificar que el producto existe
    const existing = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (existing.rows.length === 0) {
      const error = new Error(`Producto con ID ${id} no encontrado`);
      error.status = 404;
      return next(error);
    }

    // Construir query dinámicamente con solo los campos enviados
    const keys = Object.keys(fields);
    const values = Object.values(fields);

    const setClause = keys
      .map((key, index) => `${key} = $${index + 1}`)
      .join(', ');

    values.push(id); // ID al final para el WHERE

    const result = await pool.query(
      `UPDATE products
       SET ${setClause}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${values.length}
       RETURNING *`,
      values
    );

    res.status(200).json({
      success: true,
      message: 'Producto actualizado exitosamente',
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// DELETE /api/products/:id - Eliminar producto
// ─────────────────────────────────────────────
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error(`Producto con ID ${id} no encontrado`);
      error.status = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: `Producto "${result.rows[0].name}" eliminado exitosamente`,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};