const Taller = require("../models/talleres.model.js");


const obtenerTodos = async (req, res) => {

    try {

        const talleres = await Taller.findAll();

        res.status(200).json({
            estado: true,
            data: talleres
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            estado: false,
            mensaje: "error al obtener los talleres"
        });

    }

};


const obtenerPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const taller = await Taller.findByPk(id);

        if (!taller) {

            return res.status(404).json({
                estado: false,
                mensaje: "taller no encontrado"
            });

        }

        res.status(200).json({
            estado: true,
            data: taller
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            estado: false,
            mensaje: "error al obtener el taller"
        });

    }

};

module.exports = {
    obtenerTodos,
    obtenerPorId
};