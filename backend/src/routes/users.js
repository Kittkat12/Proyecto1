const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/UserTemp");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Registro de usuario ***************************** Recuerda aqui esta el registro
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Usuario registrado correctamente",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
// Login de usuario *****************Aqui esta el LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Debe ingresar correo y contraseña" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: "Error de Login" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Error de Login" });
    }
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
  message: "Login Completado",
  token,
  user: {
  _id: user._id,
  name: user.name,
  email: user.email,
  },
});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
module.exports = router;