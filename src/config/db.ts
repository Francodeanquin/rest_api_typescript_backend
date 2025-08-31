import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import colors from "colors";

dotenv.config();

const db = new Sequelize(process.env.DATABASE_URL!, {
  models: [__dirname + "/../models/**/*"],
  logging: false,
});

export async function connectDb() {
  try {
    await db.authenticate();
    await db.sync();
    console.log(colors.blue("✅ Conexión exitosa a la DB"));
  } catch (error) {
    console.log(colors.red.bold("❌ Error al conectar a la base de datos"));
    console.error(error);
  }
}

export async function disconnectDb() {
  try {
    await db.close();
    console.log(colors.yellow("🔌 Conexión cerrada correctamente"));
  } catch (error) {
    console.log(colors.red("❌ Error al cerrar la conexión"));
    console.error(error);
  }
}

export default db;
