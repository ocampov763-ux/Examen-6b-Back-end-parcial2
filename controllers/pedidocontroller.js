const Pedido = require('../models/pedido');

const pedidoController = {};

pedidoController.crearPedido = async (req, res) => {
    try {

        const { productos, total } = req.body;

        const nuevoPedido = new Pedido({
            productos,
            total
        });

        await nuevoPedido.save();

        res.status(201).json({
            mensaje: 'Pedido registrado correctamente',
            pedido: nuevoPedido
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al registrar pedido'
        });
    }
};

module.exports = pedidoController;
