const fs = require('fs');
const path = require('path');
const ubicacionArchivo = path.join(__dirname,'../Data/dataAlbum.json');

// Trae todos los álbumes del archivo JSON
function traerTodosAlbumes() {
    // Lee el archivo completo y lo convierte a un objeto JavaScript
    return JSON.parse(fs.readFileSync(ubicacionArchivo, 'utf-8'));
}

// Busca un álbum por su ID
function traerAlbumPorID(ID) {
    let albumes = traerTodosAlbumes(); //Obtiene todos los álbumes
    let album = albumes.find(album => album.ID == ID); // Busca el que tenga el ID indicado
    return album; // Devuelve el álbum encontrado
}

// Crea un nuevo álbum y lo guarda en el archivo JSON
function crearNuevoAlbum(nuevoAlbum) {
    let albumes = traerTodosAlbumes(); //Obtiene todos los álbumes
    nuevoAlbum.ID = albumes.length + 1; //Asigna un nuevo ID (uno mas que el actual)
    albumes.push(nuevoAlbum); //agrega el nuevo álbum al array
    fs.writeFileSync(ubicacionArchivo, JSON.stringify(albumes, null, 2)); //Guarda el arreglo actualizado en el JSON
    return nuevoAlbum;
}

// Elimina un álbum existente por id
function eliminarAlbumExistente(ID) {
    let albumes = traerTodosAlbumes(); //Obtiene todos los álbumes

    // Filtra los álbumes, dejando solo los que no coinciden con el id indicado
    let filtro = albumes.filter(album => album.ID !== ID);

    //Guarda en el archivo, sobreescribiendo el anterior
    fs.writeFileSync(ubicacionArchivo, JSON.stringify(filtro, null, 2));
    return true;
}

// Actualiza un álbum existente por id
function actualizarAlbumExistente(ID, nuevosDatos) {
    let albumes = traerTodosAlbumes(); //Obtiene todos los álbumes
    let index = albumes.findIndex(album => album.ID === ID);  // Busca el índice del álbum que quiero modificar

    //Álbum encontrado
    if(index !== -1){
        albumes[index] = { ...albumes[index], ...nuevosDatos }; // Reemplaza solo los campos que se enviaron en body
        fs.writeFileSync(ubicacionArchivo, JSON.stringify(albumes, null, 2)); // Guarda el arreglo actualizado en el archivo JSON
        return true;
    } else { 
        return false;
    }
}

//Exporto todas las funciones para el controlador
module.exports ={
    traerTodosAlbumes,
    traerAlbumPorID,
    crearNuevoAlbum,
    eliminarAlbumExistente,
    actualizarAlbumExistente
}