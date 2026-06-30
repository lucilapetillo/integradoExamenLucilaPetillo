const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database.js");


const talleresRoutes = require("./routes/talleresRoutes.js");
const librosRoutes = require("./routes/librosRoutes.js");

const app = express();

app.use(express.json());
app.use(cors());


app.use("/talleres", talleresRoutes);
app.use("/libros", librosRoutes);

app.get("/", (req, res) => {

    res.status(200).json({
        estado: true,
        mensaje: "Servidor funcionando correctamente"
    });

});

sequelize
    .authenticate()
    .then(() => {

        console.log("Conexión a la base de datos exitosa");

    })
    .catch((error) => {

        console.log("Error al conectar con la base de datos:", error);

    });

module.exports = app;