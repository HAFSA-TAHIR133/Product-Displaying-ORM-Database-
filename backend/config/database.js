import { Sequelize } from "sequelize";

import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize('shopping_db', 'postgres', 'Komal999$', {
  host: 'localhost',
  dialect: 'postgres'
});

export default sequelize;