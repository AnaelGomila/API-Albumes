const albumes = require('../Modelo/albumModelo');

// Obtener todos los álbumes
function listarAlbumes(req,res){
    res.status(200).json(albumes.traerTodosAlbumes());
}

// Buscar un álbum por su ID
function obtenerAlbumPorID (req,res){
    const ID = parseInt(req.params.ID); // obtengo el ID desde la URL
    const albumID = albumes.traerAlbumPorID(ID);
    if(albumID){
        res.status(200).json(albumID);
    } else{
        res.status(404).json({mensaje: 'ID no encontrado'});
    }
}

// Buscar álbumes por query 
function buscarAlbumPorQuery(req, res) {
    const { genero, cantante, año } = req.query; // contiene los parámetros de búsqueda
    let resultados = albumes.traerTodosAlbumes();

    // Si se especificó un género, filtramos los álbumes que coincidan
    if (genero) {
        resultados = resultados.filter(a => a.genero === genero);
    }
     // Si se especificó un cantante, filtramos por nombre
    if (cantante) {
        resultados = resultados.filter(a => a.cantante === cantante);
    }
    // Si se especificó un año, convierto el valor a número y comparo con el año del álbum
    if (año) {
        resultados = resultados.filter(a => a.año === parseInt(año));
    }

    if (resultados.length > 0) {
        res.status(200).json(resultados);
    } else {
        res.status(404).json({ mensaje: 'No se encontraron álbumes con esos filtros' });
    }
}
// Esta función agrega un nuevo álbum al archivo JSON
function agregarAlbum(req, res) {
    // Extrae los campos enviados desde el body de la solicitud
    const { nombre, cantante, compositor, cantidad_canciones, total_minutos, genero, total_grammys, single, año } = req.body;
    
    // Verificamos que todos los campos estén completos
    if(nombre && cantante && compositor && cantidad_canciones && total_minutos && genero && (total_grammys>=0 ) && single && año){
        //Si los datos son válidos, se envían al JSON
        albumes.crearNuevoAlbum({ nombre, cantante, compositor, cantidad_canciones, total_minutos, genero, total_grammys, single, año });
        return res.status(200).json({ mensaje: 'Álbum creado correctamente' });
    } else {
        return res.status(400).json({ mensaje: 'Faltan datos para crear el álbum' });
    }
}

// Esta función elimina un álbum existente por id
function eliminarAlbum(req, res) {
    const ID = parseInt(req.params.ID); //Obtengo el id por URL
    const eliminado = albumes.eliminarAlbumExistente(ID); //Llamo al modelo para intentar eliminar el album

    if(eliminado){
        res.status(200).json({ mensaje: 'Álbum eliminado correctamente' });
    } else {
        res.status(404).json({ mensaje: 'Álbum no existente' });
    }
}

// Esta función actualiza los datos de un álbum existente en el archivo JSON
function actualizarAlbum(req, res) {
    const ID = parseInt(req.params.ID); //Obtengo el nombre del album a actualizar por la URL
    const nuevosDatos = req.body; //Obtengo los datos en el body
    const actualizado = albumes.actualizarAlbumExistente(ID, nuevosDatos); //Llamo al modelo para intentar actualizar
    if(actualizado){
       res.status(200).json({ mensaje: 'Álbum actualizado correctamente' });
    } else {
        res.status(404).json({ mensaje: 'Álbum no existente' });
    }
}

// Esta función calcula estadísticas generales sobre los álbumes almacenados
function obtenerEstadisticas(req, res) {
    const listaAlbumes = albumes.traerTodosAlbumes(); //Obtengo lista completa de los álbumes
    const totalAlbumes = listaAlbumes.length; //Cantidad total de álbumes

    const totalCanciones = listaAlbumes.reduce((suma, album) => suma + album.cantidad_canciones, 0); // Sumo todas las canciones de todos los álbumes
    const totalMinutos = listaAlbumes.reduce((suma, album) => suma + album.total_minutos, 0); // Sumo todos los minutos de todos los álbumes

    res.status(200).json({
        Total_albumes: totalAlbumes,
        Total_canciones: totalCanciones,
        Total_minutos: totalMinutos
    });
}
 //Exporto todas mis funciones 
module.exports={
    listarAlbumes,
    obtenerAlbumPorID,
    agregarAlbum,
    eliminarAlbum,
    actualizarAlbum,
    buscarAlbumPorQuery,
    obtenerEstadisticas
}
