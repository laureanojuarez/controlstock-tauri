import { sequelize } from "./db.js";
import { Productos } from "./models/Productos.model.js";
import { User } from "./models/User.model.js";


async function iniciarServidor() {


    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // Models sync
        await User.sync();
        await Productos.sync()
        console.log('Models were synchronized successfully.');


        console.log(User.findAll)

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

iniciarServidor()
