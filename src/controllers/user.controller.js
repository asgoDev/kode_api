import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
  try {
    let { username, password, role } = req.body;

    password = await hashPassword(password);

    const newUser = new User({ username, password, role });
    await newUser.save();

    res.status(201).json({
      message: "Usuario registrado correctamente",
      userId: newUser._id,
    });
  } catch (err) {
    res.status(400).json({
      error: "No se pudo registrar el usuario",
      details: err.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user)
      return res.status(401).json({ error: "Usuario o contraseña inválidos" });

    const valid = await comparePassword(password, user.password);
    if (!valid)
      return res.status(401).json({ error: "Usuario o contraseña inválidos" });

    const token = signToken(user);

    res.json({
      message: "Inicio de sesión exitoso",
      token,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({
      error: "Error en el proceso de login",
      details: err.message,
    });
  }
};

export const welcomeMessage = (req, res) => {
  res.json({
    message: `Bienvenido al sistema, usuario ${req.user.username}`,
    role: req.user.role,
  });
};
