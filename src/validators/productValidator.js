const Joi = require('joi');

// Schema para CREAR producto (todos los campos requeridos excepto image_url)
const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'string.max': 'El nombre no puede superar 255 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  description: Joi.string().max(1000).optional().allow('').messages({
    'string.max': 'La descripción no puede superar 1000 caracteres',
  }),
  price: Joi.number().positive().precision(2).required().messages({
    'number.base': 'El precio debe ser un número',
    'number.positive': 'El precio debe ser mayor a 0',
    'any.required': 'El precio es obligatorio',
  }),
  stock: Joi.number().integer().min(0).required().messages({
    'number.base': 'El stock debe ser un número entero',
    'number.integer': 'El stock debe ser un número entero',
    'number.min': 'El stock no puede ser negativo',
    'any.required': 'El stock es obligatorio',
  }),
});

// Schema para ACTUALIZAR producto (todos opcionales)
const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).optional(),
  description: Joi.string().max(1000).optional().allow(''),
  price: Joi.number().positive().precision(2).optional(),
  stock: Joi.number().integer().min(0).optional(),
  image_url: Joi.string().uri().optional().allow(''),
}).min(1).messages({
  'object.min': 'Debes enviar al menos un campo para actualizar',
});

// Función validadora genérica
const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message);
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: messages,
    });
  }
  next();
};

module.exports = {
  validateCreate: validate(createProductSchema),
  validateUpdate: validate(updateProductSchema),
};