const express = require('express');

// Crear el router
const router = express.Router();

// Importo el controlador donde están las funciones
const controlador = require('../Controlador/albumControlador');

// Importo los middlewares de validación
const { validarExistencia, validarDatos, validarActualizar, validarTipos } = require('../Middlewares/validateData');


//Obtener todos los álbumes
router.get('/albumes', controlador.listarAlbumes);

//Obtener un álbum específico por ID
router.get('/albumes/id/:ID', controlador.obtenerAlbumPorID);

//Buscar por query
router.get('/buscar', controlador.buscarAlbumPorQuery);

//Crear un nuevo álbum y usa validación antes de guardar
router.post('/nuevo', validarDatos,validarTipos, controlador.agregarAlbum);

//Eliminar un álbum existente y también verifica su existencia
router.delete('/eliminar/:ID', validarExistencia, controlador.eliminarAlbum); 

//Actualizar un álbum existente y verifica que exista antes de modificar
router.put('/actualizar/:ID', validarExistencia, validarActualizar, controlador.actualizarAlbum); 

//Obtener estadísticas de los álbumes
router.get('/estadisticas', controlador.obtenerEstadisticas);

// Exporto el router para usarlo en index.js
module.exports = router;

