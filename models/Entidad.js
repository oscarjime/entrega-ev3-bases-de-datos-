const mongoose = require('mongoose');

const entidadSchema = new mongoose.Schema({
    nombreEntidad: { 
        type: String, 
        required: [true, 'El nombre de la entidad es obligatorio'] 
    },
    descripcion: { 
        type: String 
    },
    // Relacion referencial utilizando el ObjectId del Usuario
    usuarioAsignado: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Usuario', 
        required: [true, 'El ID del usuario asignado es obligatorio'] 
    }
});

module.exports = mongoose.model('Entidad', entidadSchema);