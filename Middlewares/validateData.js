const albumes = require('../Modelo/albumModelo');

// Verifica si el álbum existe antes de actualizar o eliminar
function validarExistencia(req, res, next) {
    const ID = parseInt(req.params.ID); //Obtengo el nombre del álbum por URL
    const todos = albumes.traerTodosAlbumes();
    const existe = todos.some(album => album.ID === ID); //Verifico si existe un álbum con el mismo nombre

    //Si no existe devuelve un 404
    if (!existe) {
        return res.status(404).json({ mensaje: 'El álbum no existe' });
    }
    next();
}

//Verifica que los campos sean del tipo de dato correcto
function validarTipos(req, res, next) {
    const { nombre, cantante, compositor, cantidad_canciones, total_minutos, genero, total_grammys, año } = req.body;

    // Valida que los campos numéricos sean números
    if (isNaN(cantidad_canciones) || isNaN(total_minutos) || isNaN(total_grammys) || isNaN(año)) {
        return res.status(400).json({ mensaje: 'Los campos cantidad_canciones, total_minutos, total_grammys y año deben ser números' });
    }    

    // Valida que los campos de texto sean strings
    if (typeof nombre !== 'string' || typeof cantante !== 'string' || typeof compositor !== 'string' || typeof genero !== 'string' ) {
        return res.status(400).json({ mensaje: 'Los campos nombre, cantante, compositor y genero deben ser texto' });
    }

    next(); 
}

// Verifica que no haya campos vacíos al crear
function validarDatos(req, res, next) {

    //Obtengo los datos del body
    const { nombre, cantante, compositor, cantidad_canciones, total_minutos, genero, total_grammys, single, año } = req.body;

     // Si falta alguno de los campos obligatorios, devolvemos error 400. 
    if (!nombre || !cantante || !compositor || !cantidad_canciones || !total_minutos || !genero || total_grammys === undefined || total_grammys === null  || !single || !año) {
        return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
    }
    next();
}

//Verifica que haya al menos un dato en el body
function validarActualizar (req,res,next){
    const datos = req.body; //Obtengo todo lo ingresado en el body
    if (Object.keys(datos).length === 0) { //Un if para controlar si ingresaron un dato
        return res.status(400).json({ mensaje: 'Debe enviar al menos un campo para actualizar' });
    }
    if (datos.ID) {
  return res.status(400).json({ mensaje: 'No se puede modificar el ID del álbum' });
}
    next();
}

module.exports = { validarExistencia, validarDatos, validarActualizar,validarTipos }; // Exporto los middlewares para usarlo en Vista.js
