import { connectDb } from "./config/db";
import server from "./server";
import colors from "colors";

const port = process.env.PORT || 4000;

async function start() {
  await connectDb();
}
server.listen(port, () => {
  console.log(colors.cyan.bold(`Rest api en el puerto ${port}`));
});

start();
