const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const habitsRouter = require("./routes/habits");
const usersRouter = require("./routes/users");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API de hábitos funcionando" });
});

// Rutas de hábitos
app.use("/habits", habitsRouter);
app.use("/users", usersRouter);
// Arranque con conexión a MongoDB
async function start() {
  try {
    console.log("Intentando conectar a MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("Conectado a MongoDB Atlas");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
  } catch (err) {
    console.error("Error conectando a MongoDB:", err.message);
  }
}

start();