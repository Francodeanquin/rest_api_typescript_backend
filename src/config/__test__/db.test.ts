import db, { connectDb, disconnectDb } from "../db";

describe("ConnectDB", () => {
  it("Should handle database connection error", async () => {
    jest
      .spyOn(db, "authenticate")
      .mockRejectedValueOnce(
        new Error("❌ Error al conectar a la base de datos")
      );

    const consoleSpy = jest.spyOn(console, "log").mockImplementation();
    await connectDb();
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("❌ Error al conectar a la base de datos")
    );

    consoleSpy.mockRestore();
  });
});

describe("disconnectDb", () => {
  it("Should handle database close error", async () => {
    jest
      .spyOn(db, "close")
      .mockRejectedValue(new Error("❌ Error al cerrar la conexión"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();
    await disconnectDb();
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("❌ Error al cerrar la conexión")
    );
  });
});
