require("dotenv").config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { pool } = require('./db'); //db.js controla el acceso a la base, por si se cambia el DBMS
const fs = require("fs");
const path = './uploads';

if (!fs.existsSync(path)){
    fs.mkdirSync(path);
}

const app = express();
const port = 3000;
app.use(cors());
const configAlmacenamiento = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: configAlmacenamiento });
app.post('/upload', upload.single('archivo'), async (req, res) => {
  // Aquí, gracias a "upload.single('archivo')", 
  // ya tenés disponible req.file y req.body
  
  try {
    if (!req.file) {
      return res.status(400).send('No se adjuntó archivo.');
    }

    // Análisis: Acá tomás los datos que necesitas de esos objetos
    const nombreOriginal = req.file.originalname;
    const pathGuardado = req.file.path;
    
    // Si tuvieras más campos en el formulario, vendrían en req.body
    // const idSocio = req.body.idSocio; 

    // Interactuás con la BD usando el pool que importaste
    await pool.query(
      'CALL sp_insertar_comprobante($1, $2)', 
      [nombreOriginal, pathGuardado]
    );

    res.status(200).send('Subido y guardado en BD con éxito.');
    
  } catch (error) {
    console.error('Error al procesar:', error);
    res.status(500).send('Error en el servidor.');
  }
});
app.listen(port, () => {
  console.log(`Servidor activo en puerto ${port}`);
});
