const producto = require('../models/producto');

const fs = require('fs');
const path = require('path');
const bwipjs = require('bwip-js');

const productoController = {}

//funcion para crear un producto
productoController.crearProducto = async(req, res) => {

    try {

        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        const { nombreProducto, descripcion, precio } = req.body;

        let imgUrl = '';

        if(req.file){
            imgUrl = `/uploads/${req.file.filename}`;
        }

        const nuevoProducto = new producto({
            nombreProducto,
            descripcion,
            precio,
            imgUrl
        });

        await nuevoProducto.save();

        res.status(201).json({
            message: 'Producto creado exitosamente',
            producto: nuevoProducto
        });

    } catch (error) {

        console.error("ERROR CREAR PRODUCTO:");
        console.error(error);

        res.status(500).json({
            message: 'Error al crear el producto',
            error: error.message
        });
    }
}
///Obtener productos
productoController.obtenerProductos = async (req, res) => {
    try {

        console.log('Obteniendo productos...');
        const productos = await producto.find();
        res.status(200).json(productos);

    } catch (error) {
        console.error('Error al obtener los productos:', error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
}
///Obtener productos por ID
productoController.obtenerProductoId = async (req, res) => {
    try {

        const { id } = req.params;
        const productoEncontrado = await producto.findById(id);

        if (!productoEncontrado) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }


        res.status(200).json(productoEncontrado);

    } catch (error) {
        console.error('Error al obtener los productos:', error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }



}
//actualizar producto
productoController.actualizarProducto = async (req, res) => {
    try {

        const { id } = req.params;
        const { nombreProducto, descripcion, precio } = req.body;

        //buscar producto
        const productoEncontrado = await producto.findById(id);

        //validar si existe
        if (!productoEncontrado) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        //imagen nueva
        let imgUrl = productoEncontrado.imgUrl;

        if (req.file) {
            imgUrl = `/uploads/${req.file.filename}`;
        }


        //actualizar
        const productoActualizado = await producto.findByIdAndUpdate(
            id,
            {
                nombreProducto,
                descripcion,
                precio,
                imgUrl  //se cambio el nombre ya que se mezclaban mayusculas con minusculas quedando imgUrl 
                //por que no actualizaba la imagen 
            },
            { new: true }
        );

        res.status(200).json({
            message: 'Producto actualizado correctamente',
            producto: productoActualizado
        });

    } catch (error) {

        console.error('Error al actualizar el producto:', error);

        res.status(500).json({
            error: 'Error al actualizar el producto'
        });
    }
}

///Eliminar producto
productoController.eliminarProducto = async (req, res) => {
    try {

        console.log('Eliminando producto...');

        const { id } = req.params;

        const productoEliminado = await producto.findByIdAndDelete(id);

        if (!productoEliminado) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente'
        });

    } catch (error) {

        console.error('Error al eliminar el producto:', error);

        res.status(500).json({
            error: 'Error al eliminar el producto'
        });
    }
}

////Ver imagen


productoController.obtenerImagenProducto = async (req, res) => {

    try {

        const { id } = req.params;

        const productoEncontrado = await producto.findById(id);

        if (!productoEncontrado) {

            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        const nombreImagen = path.basename(productoEncontrado.imgUrl);

        const rutaImagen = path.join(
            __dirname,
            '../uploads',
            nombreImagen
        );

        res.sendFile(rutaImagen);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al obtener imagen'
        });
    }
}





//exportar funciones
module.exports = productoController;