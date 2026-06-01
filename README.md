# API REST - Álbumes Musicales

**Tema elegido:** Álbumes musicales.  
**Motivo:** Elegí la música como temática porque es algo que disfruto mucho y me pareció una buena forma de aprender mientras trabajo con datos que me resultan familiares y entretenidos.

Esta API REST permite Crear, Leer, Actualizar y Eliminar álbumes de un archivo JSON que simula una base de datos.  
Además, incluye Middlewares personalizados, consultas por params y por query, y un Endpoint extra de estadísticas.

---------------------------------------------------------------------------------------------


## Estructura del proyecto

```
API/
├── Controlador/
│ └── albumControlador.js
├── Data/
│ └── dataAlbum.json
├── Middlewares/
│ ├── logger.js
│ └── validateData.js
├── Modelo/
│ └── albumModelo.js
├── Vista/
│ └── albumVista.js
├── index.js
├── logs.txt
├── package.json
└── package-lock.json

```


### Función de cada carpeta
- **Controlador:** Lógica de trabajo (listar, crear, actualizar, eliminar álbumes).  
- **Data:** Archivo JSON que simula la base de datos.  
- **Middlewares:** Funciones que se ejecutan antes o después de las rutas (logger y validaciones).  
- **Modelo:** Lectura y escritura de datos en `dataAlbum.json` usando `fs`.  
- **Vista:** Define las rutas y conecta con el controlador.  
- **index.js:** Punto de entrada del servidor Express.  
- **logs.txt:** Archivo donde se guardan los registros de las peticiones.  
- **package.json:** Configuración del proyecto Node.js y dependencias.

---------------------------------------------------------------------------------------------


## Endpoints documentados

| Método    | Ruta                       | Descripción                                      | Ejemplo de uso                         |
|-----------|----------------------------|--------------------------------------------------|----------------------------------------|
| **GET**   | `/album/albumes`           | Obtiene todos los álbumes                        | `/album/albumes`                       |
| **GET**   | `/album/albumes/id/:id`    | Busca un álbum por su ID                         | `/album/albumes/id/3`                  |
| **GET**   | `/album/buscar?campo=valor`| Filtra álbumes por query (género, cantante o año)| `/album/buscar?cantante=Taylor Swift`|
| **POST**  | `/album/nuevo`             | Crea un nuevo álbum                              |  JSON en body  (ejemplo abajo)         |
| **PUT**   | `/album/actualizar/:nombre`| Modifica un álbum existente                      | `/album/actualizar/Folklore`           |
| **DELETE**| `/album/eliminar/:nombre`  | Elimina un álbum existente                       | `/album/eliminar/Red`                  |
| **GET**   | `/album/estadisticas`      | Devuelve estadísticas generales                  | `/album/estadisticas`                  |

---

## Ejemplo de creación (`POST /album/nuevo`)

```json
{
  "nombre": "Evermore",
  "cantante": "Taylor Swift",
  "compositor": "Taylor Swift, Aaron Dessner",
  "cantidad_canciones": 15,
  "total_minutos": 60,
  "genero": "Indie pop",
  "total_grammys": 1,
  "single": "Willow",
  "año": 2020
}
```

---------------------------------------------------------------------------------------------

## Middlewares implementados

### `logger.js`
Registra cada solicitud HTTP mostrando:

```
[GET] /album/albumes - 28/10/2025, 15:42:10
```
Además, almacena todos los registros en `logs.txt`.

### `validateData.js`
- Verifica que el álbum exista antes de actualizar o eliminar.
- Controla que los campos no estén vacíos en la creación (todos los campos son obligatorios, total_grammys puede ser 0).
- Al usar el PUT debe haber un campo como minimo en el body
- No se puede modificar el ID con PUT
- Los campos cantidad_canciones, total_minutos, total_grammys, año deben ser números.
- Los campos nombre,cantante,compositor,genero deben ser string.  

---------------------------------------------------------------------------------------------

### Lógica de validación
Las validaciones se realizan mediante los middlewares del archivo **`validateData.js`**, antes de llegar al controlador.  
Esto asegura que solo se procesen solicitudes con datos correctos o existentes.

### Ejemplo de error al crear un álbum
**Request:**
```json
{
  "nombre": "",
  "cantante": "Taylor Swift",
  "año": 2025
}
```
**Response:**
```json
{
  "mensaje": "Faltan campos obligatorios"
}
```
---------------------------------------------------------------------------------------------
# Ejemplos de uso en Postman

## GET – Obtener todos los álbumes
- **Método:** GET  
- **URL:** `http://localhost:3000/album/albumes`  
- **Descripción:** Devuelve el listado completo de álbumes.  

**Respuesta:**
```json
[
 {
    "ID": 1,
    "nombre": "Folklore",
    "cantante": "Taylor Swift",
    "compositor": "Taylor Swift, Aaron Dessner, Jack Antonoff",
    "cantidad_canciones": 16,
    "total_minutos": 63,
    "genero": "Indie folk",
    "total_grammys": 1,
    "single": "Cardigan",
    "año": 2020
  },
  {
    "ID": 2,
    "nombre": "Red",
    "cantante": "Taylor Swift",
    "compositor": "Taylor Swift, Max Martin, Shellback, Jack Antonoff",
    "cantidad_canciones": 16,
    "total_minutos": 65,
    "genero": "Pop country",
    "total_grammys": 0,
    "single": "We Are Never Ever Getting Back Together",
    "año": 2012
  },
]
```

---------------------------------------------------------------------------------------------

## GET por ID
- **Método:** GET  
- **URL:** `http://localhost:3000/album/albumes/id/7`  
- **Descripción:** Devuelve el álbum con ID = 7.  

**Respuesta:**
```json
{
    "ID": 7,
    "nombre": "Guts",
    "cantante": "Olivia Rodrigo",
    "compositor": "Olivia Rodrigo, Dan Nigro",
    "cantidad_canciones": 12,
    "total_minutos": 39,
    "genero": "Alternative pop",
    "total_grammys": 0,
    "single": "Vampire",
    "año": 2023
  },
```

---------------------------------------------------------------------------------------------

## GET con Query
- **Método:** GET  
- **URL:** `http://localhost:3000/album/buscar?cantante=Lady Gaga`  
- **Descripción:** Filtra los álbumes por nombre de cantante o género.  

**Respuesta:**
```json
[
 {
    "ID": 5,
    "nombre": "The Fame",
    "cantante": "Lady Gaga",
    "compositor": "Lady Gaga, Rob Fusari, RedOne",
    "cantidad_canciones": 14,
    "total_minutos": 54,
    "genero": "Dance pop",
    "total_grammys": 2,
    "single": "Just Dance",
    "año": 2008
  }
]
```

---------------------------------------------------------------------------------------------

## POST – Crear un nuevo álbum
- **Método:** POST  
- **URL:** `http://localhost:3000/album/nuevo`  
- **Body → raw → JSON:**
```json
{
  "nombre": "Evermore",
  "cantante": "Taylor Swift",
  "compositor": "Taylor Swift, Aaron Dessner",
  "cantidad_canciones": 15,
  "total_minutos": 60,
  "genero": "Indie pop",
  "total_grammys": 1,
  "single": "Willow",
  "año": 2020
}
```

**Respuesta:**
```json
{
  "mensaje": "Álbum creado correctamente"
}
```

**Si falta un campo:**
```json
{
  "mensaje": "Faltan campos obligatorios"
}
```

---------------------------------------------------------------------------------------------

## PUT – Actualizar un álbum existente
- **Método:** PUT  
- **URL:** `http://localhost:3000/album/actualizar/1`  
- **Body → raw → JSON:**
```json
{
  "total_grammys": 3,
  "cantidad_canciones": 17
}
```

**Respuesta:**
```json
{
  "mensaje": "Álbum actualizado correctamente"
}
```

**Si el álbum no existe:**
```json
{
  "mensaje": "El álbum no existe"
}
```

---------------------------------------------------------------------------------------------

## DELETE – Eliminar un álbum
- **Método:** DELETE  
- **URL:** `http://localhost:3000/album/eliminar/2`  

**Respuesta:**
```json
{
  "mensaje": "Álbum eliminado correctamente"
}
```

**Si no existe:**
```json
{
  "mensaje": "El álbum no existe"
}
```

---------------------------------------------------------------------------------------------

## GET – Estadísticas
- **Método:** GET  
- **URL:** `http://localhost:3000/album/estadisticas`  
- **Descripción:** Muestra estadísticas generales sobre los álbumes.  

**Respuesta:**
```json
{
    "Total_albumes": 10,
    "Total_canciones": 131,
    "Total_minutos": 476
}
```

---------------------------------------------------------------------------------------------

## 🧠 Conclusión

Hubo momentos en los que me perdía entre tantos .js, me costó organizar los diferentes archivos y recordar en qué parte iba cada cosa. Luego empecé a entender cómo se conectaban el modelo, la vista y el controlador.

**Aprendizaje principal:** la importancia de mantener una estructura clara, reutilizable y modular dentro de una API REST.  



