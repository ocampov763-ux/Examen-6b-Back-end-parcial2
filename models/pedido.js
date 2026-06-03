const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
    productos: [
        {
            id: String,
            nombre: String,
            precio: Number,
            cantidad: Number
        }
    ],
    total: Number,
    fecha: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Pedido', pedidoSchema);
