const { Router } = require('express');
const router = Router();

const pedidoController = require('../controllers/pedidoController');

router.post('/crearPedido', pedidoController.crearPedido);

module.exports = router;
