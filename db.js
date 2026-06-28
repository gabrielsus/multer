require("dotenv").config();
const { Pool } = require("pg");

// Configuramos el pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Esto es opcional, ayuda a evitar advertencias de SSL en entornos locales
  ssl: {
    rejectUnauthorized: false
  }
});

// ESTO ES LO QUE TE FALTA: Exportar el objeto para que otros archivos lo usen
module.exports = { 
  pool 
};