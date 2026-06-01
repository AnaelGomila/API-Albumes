const cors = require('cors')
const express = require("express");
const app = express();
const PORT = 3000;
const albumVista = require('./Vista/albumVista');
const logger = require('./Middlewares/logger');
app.use(cors())
app.use(express.json());
app.use(logger);

app.use('/album', albumVista);
app.listen(PORT, ()=>{
    console.log(`http://localhost${PORT}`);
})