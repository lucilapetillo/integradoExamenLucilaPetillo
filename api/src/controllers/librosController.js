const Libro = require("../models/libros.model.js");


const obtenerTodos = async (req, res) => {

    try {

        const libros = await Libro.findAll();

        res.status(200).json({
            estado: true,
            data: libros
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            estado: false,
            mensaje: "error al obtener los libros"
        });

    }

};


const obtenerPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const libro = await Libro.findByPk(id);

        if (!libro) {

            return res.status(404).json({
                estado: false,
                mensaje: "libro no encontrado"
            });

        }

        res.status(200).json({
            estado: true,
            data: libro
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            estado: false,
            mensaje: "error al obtener el libro"
        });

    }

};

module.exports = {
    obtenerTodos,
    obtenerPorId
};