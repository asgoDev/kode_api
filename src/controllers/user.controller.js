import { success } from "zod";
import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";

export const registerUser = async (req, res, next) => {
  try {
    let { username, password, role } = req.body;

    password = await hashPassword(password);

    const newUser = new User({ username, password, role });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "Usuario registrado correctamente",
      userId: newUser._id,
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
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
      success: true,
      message: "Inicio de sesión exitoso",
      token,
      role: user.role,
    });
  } catch (err) {
    next(err);
  }
};

export const welcomeMessage = (req, res, next) => {
  res.json({
    success: true,
    message: `Bienvenido al sistema, usuario ${req.user.username}`,
    role: req.user.role,
  });
};
