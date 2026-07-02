const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const entidadRoutes = require('./routes/entidadRoutes');

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); 

const MONGO_URI = 'mongodb://127.0.0.1:27017/evaluacion_unidad3_db';
mongoose.connect(MONGO_URI)
    .then(() => console.log('>>> Conexion exitosa a MongoDB.'))
    .catch(err => console.error('Error al conectar a MongoDB:', err));


app.use('/api', entidadRoutes);


app.listen(PORT, () => {
    console.log(`>>> Servidor ejecutandose en: http://localhost:${PORT}`);
});