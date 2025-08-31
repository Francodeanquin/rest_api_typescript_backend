import { connectDb, disconnectDb } from "../config/db";

beforeAll(async () => {
  await connectDb();
}, 10000);

afterAll(async () => {
  await disconnectDb();
});
