const { Schema, model } = require('mongoose');

const productoSchema = new Schema({
    nombreProducto: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    precio: {
        type: String,
        required: true
    },
    imgUrl:{
        type:String,
        required:false
    }





});

module.exports = model('Producto', productoSchema);