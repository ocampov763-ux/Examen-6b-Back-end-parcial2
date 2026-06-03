const mongoose = require('mongoose');

const conexion = async () => {
    try {
        await mongoose.connect('mongodb://admin:admin12345@ac-jxkkn0l-shard-00-00.szr3lyx.mongodb.net:27017,ac-jxkkn0l-shard-00-01.szr3lyx.mongodb.net:27017,ac-jxkkn0l-shard-00-02.szr3lyx.mongodb.net:27017/?ssl=true&replicaSet=atlas-mxvmt9-shard-0&authSource=admin&appName=Cluster0');
        console.log('Conexión a la base de datos exitosa');
    } catch (error) {
        console.log('Error al conectar a la base de datos:', error);
    }

}
    module.exports = conexion;