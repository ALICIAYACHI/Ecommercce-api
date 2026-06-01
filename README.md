# 🛒 Ecommerce API - Express.js + PostgreSQL

API RESTful para gestión de productos de un ecommerce, con integración de imagen automática desde **Lorem Picsum API**.

## 🛠️ Tecnologías

- **Node.js** + **Express.js** — Backend
- **PostgreSQL** (Render) — Base de datos
- **Joi** — Validación de datos
- **Morgan** — Logging de requests
- **Axios** — Consumo de API externa
- **pg** — Driver de PostgreSQL para Node.js

---

## 📁 Estructura del Proyecto

```
ecommerce-api/
├── src/
│   ├── config/
│   │   └── db.js                  # Conexión y creación de tabla
│   ├── controllers/
│   │   └── productController.js   # Lógica de negocio + API externa
│   ├── middlewares/
│   │   ├── logger.js              # Logging con Morgan
│   │   └── errorHandler.js        # Manejo global de errores
│   ├── routes/
│   │   └── productRoutes.js       # Definición de rutas
│   ├── validators/
│   │   └── productValidator.js    # Validaciones con Joi
│   └── app.js                     # Punto de entrada
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Instalación Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/ecommerce-api.git
cd ecommerce-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Editar `.env` con tus credenciales:

```env
PORT=3000
DB_HOST=dpg-xxxx.oregon-postgres.render.com
DB_PORT=5432
DB_NAME=pastillerodb
DB_USER=pastillerodb_user
DB_PASSWORD=tu_password
DB_SSL=true
NODE_ENV=development
```

### 4. Ejecutar

```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start
```

---

## 🌐 URL del Proyecto en Línea

```
https://tu-app.onrender.com
```

---

## 📡 Endpoints de la API

### Base URL
```
http://localhost:3000/api
```

---

### `GET /api/products` — Listar todos los productos

```bash
curl -X GET http://localhost:3000/api/products
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "Laptop Gaming",
      "description": "Laptop de alto rendimiento",
      "price": "1500.00",
      "stock": 10,
      "image_url": "https://picsum.photos/id/23/400/400",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### `GET /api/products/:id` — Obtener producto por ID

```bash
curl -X GET http://localhost:3000/api/products/1
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Laptop Gaming",
    "description": "Laptop de alto rendimiento",
    "price": "1500.00",
    "stock": 10,
    "image_url": "https://picsum.photos/id/23/400/400"
  }
}
```

**Producto no encontrado (404):**
```json
{
  "success": false,
  "message": "Producto con ID 99 no encontrado"
}
```

---

### `POST /api/products` — Crear producto *(imagen automática)*

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Teclado Mecánico",
    "description": "Teclado RGB con switches Cherry MX",
    "price": 120.99,
    "stock": 25
  }'
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Producto creado exitosamente",
  "data": {
    "id": 2,
    "name": "Teclado Mecánico",
    "description": "Teclado RGB con switches Cherry MX",
    "price": "120.99",
    "stock": 25,
    "image_url": "https://picsum.photos/id/456/400/400"
  }
}
```

**Error de validación (400):**
```json
{
  "success": false,
  "message": "Error de validación",
  "errors": [
    "El nombre es obligatorio",
    "El precio debe ser mayor a 0"
  ]
}
```

---

### `PUT /api/products/:id` — Actualizar producto

```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 1350.00,
    "stock": 8
  }'
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "message": "Producto actualizado exitosamente",
  "data": {
    "id": 1,
    "name": "Laptop Gaming",
    "price": "1350.00",
    "stock": 8
  }
}
```

---

### `DELETE /api/products/:id` — Eliminar producto

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "message": "Producto \"Laptop Gaming\" eliminado exitosamente"
}
```

---

## 🔗 API Externa Utilizada

**Lorem Picsum** — `https://picsum.photos`
- No requiere API key
- Genera imágenes aleatorias de alta calidad
- Formato usado: `https://picsum.photos/id/{randomId}/400/400`

---

## 🚀 Despliegue en Render

1. Crear cuenta en [render.com](https://render.com)
2. **New Web Service** → conectar repositorio GitHub
3. Configurar:
   - **Build Command:** `npm install`
   - **Start Command:** `node src/app.js`
4. Agregar variables de entorno en el panel de Render
5. Deploy automático ✅