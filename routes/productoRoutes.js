const { Router } = require("express");
const router = Router();
const multer = require('multer');
const path=require('path');
const productoController = require('../controllers/productoController');


/// configurar multer para gurdar las imagenes
const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'uploads/')
    },

    filename: function(req, file, cb){
        cb(null,Date.now()+path.extname(file.originalname))


    }
})

const upload=multer({storage: storage})

router.post('/crearProducto', upload.single('imagen'), productoController.crearProducto);
router.get('/obtenerProductos', productoController.obtenerProductos)
router.get('/obtenerProductoId/:id', productoController.obtenerProductoId);
router.put('/actualizarProducto/:id', upload.single('imagen'), productoController.actualizarProducto);
router.delete('/eliminarProducto/:id', productoController.eliminarProducto);
router.get('/imagenProducto/:id', productoController.obtenerImagenProducto);
module.exports = router;