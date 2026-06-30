require("dotenv").config();

const app = require("./src/app.js");
const sequelize = require("./src/config/database.js");

const PORT = process.env.PORT || 3000;

sequelize
    .sync({ alter: true })
    .then(() => {

        console.log("Modelos sincronizados con la base de datos");

        app.listen(PORT, () => {

            console.log(`Servidor corriendo en http://localhost:${PORT}`);

        });

    })
    .catch((error) => {

        console.log("Error al sincronizar modelos:", error);

    });