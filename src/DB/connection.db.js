import { Sequelize } from "sequelize";
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_USER } from "../config.js";

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: "mysql"
})

export async function connectToDb(app, PORT) {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: false });
        console.log('Database models synchronized successfully.');

        app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`)
        })
        console.log('Connection has been established successfully.');
    }
    catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
