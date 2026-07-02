const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const usuarioSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre es obligatorio'] 
    },
    rut: { 
        type: String, 
        required: [true, 'El RUT es obligatorio'] 
    },
    correo: { 
        type: String, 
        required: [true, 'El correo es obligatorio'] 
    },
    telefono: { 
        type: String 
    },
    fechaNacimiento: { 
        type: Date,
        validate: {
            validator: function(v) {
                return v < new Date(); // Valida que sea una fecha pasada
            },
            message: 'La fecha de nacimiento debe ser anterior a la fecha actual.'
        }
    },
    nacionalidad: { 
        type: String, 
        required: [true, 'La nacionalidad es obligatoria'],
        uppercase: true,
        minlength: [2, 'Debe ser un codigo ISO de 2 letras (ej: CL)'],
        maxlength: [2, 'Debe ser un codigo ISO de 2 letras (ej: CL)']
    },
    genero: { 
        type: String, 
        enum: {
            values: ['M', 'F', 'O'],
            message: '{VALUE} no es un genero velido (M, F, O)'
        }
    },
    direccion: {
        type: {
            comuna: { type: String, required: true },
            calle: { type: String, required: true },
            numero: { type: String, required: true },
            departamento: { type: String }
        },
        required: [true, 'La direccion completa es obligatoria']
    },
    contrasena: { 
        type: String, 
        required: [true, 'La contrasena es obligatoria'] 
    },
    fechaRegistro: { 
        type: Date, 
        default: Date.now 
    },
    activo: { 
        type: Boolean, 
        default: true 
    }
});

// Encriptación automática de contraseña antes de guardar el usuario
usuarioSchema.pre('save', async function() {
    if (!this.isModified('contrasena')) return;
    
    const salt = await bcrypt.genSalt(10);
    this.contrasena = await bcrypt.hash(this.contrasena, salt);
});

module.exports = mongoose.model('Usuario', usuarioSchema);