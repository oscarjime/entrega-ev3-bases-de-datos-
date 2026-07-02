const Entidad = require('../models/Entidad');
const Usuario = require('../models/Usuario');

// Metodo POST: Guardar una nueva entidad asignada a un usuario
const crearEntidad = async (req, res) => {
    try {
        const nuevaEntidad = new Entidad(req.body);
        await nuevaEntidad.save();
        res.status(201).json({ mensaje: 'Entidad registrada con exito', data: nuevaEntidad });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Metodo POST auxiliar para poder crear Usuarios de prueba facilmente
const crearUsuario = async (req, res) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        await nuevoUsuario.save();
        res.status(201).json({ mensaje: 'Usuario registrado con exito', data: nuevoUsuario });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Metodo GET: Consulta avanzada usando la agregacion $lookup
const obtenerEntidadesConUsuarios = async (req, res) => {
    try {
        const resultados = await Entidad.aggregate([
            {
                $lookup: {
                    from: 'usuarios',         // Nombre exacto de la coleccion de usuarios en la BD
                    localField: 'usuarioAsignado', 
                    foreignField: '_id',           
                    as: 'datosUsuario'             
                }
            },
            {
                $unwind: {
                    path: '$datosUsuario',
                    preserveNullAndEmptyArrays: true // Muestra la entidad aunque no tenga un usuario valido
                }
            }
        ]);
        res.status(200).json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { crearEntidad, crearUsuario, obtenerEntidadesConUsuarios };