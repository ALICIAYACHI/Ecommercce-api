const morgan = require('morgan');

// Formato personalizado: método, ruta, estado, tiempo
const logger = morgan(':method :url :status :response-time ms - :res[content-length]');

module.exports = logger;