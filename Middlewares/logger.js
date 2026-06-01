const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '../logs.txt'); // Se guarda en la carpeta raíz del proyecto

// Middleware que registra cada solicitud HTTP que llega al servidor
function logger(req, res, next) {
    
    const fecha = new Date().toLocaleString('es-AR'); // Obtengo la fecha y hora actual
    const mensaje = `[${req.method}] ${req.originalUrl} - ${fecha}\n`; // Crea el mensaje que se va a guardar, con método y ruta solicitada

    console.log(mensaje.trim()); //Muestra mensaje por consola
    fs.appendFileSync(logPath, mensaje); // Agrega la línea al archivo logs.txt
    next();
}

module.exports = logger; //Exporta el middleware para usarlo en el index
