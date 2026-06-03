const conexion = require('./config/db')
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bwipjs = require('bwip-js');


console.log('Iniciando el servidor...');


///Conexion con la base de datos
conexion();
///puerto y arrancar el server

const app = express();
const port = 3000;


///Usar el server

app.use(bodyParser.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/uploads',express.static(path.join(__dirname,'uploads')))
app.use('/uploads', express.static('uploads'));
app.use('/api', require('./routes/pedido.routes'));

//rutas
const productoRoutes = require('./routes/productoRoutes');
app.use('/api', productoRoutes);

///Inicializar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);

})