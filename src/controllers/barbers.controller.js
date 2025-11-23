import Barber from "../models/barber.model.js";
import { hashPassword } from "../utils/hash.js";

export const registerBarber = async (req, res) => {
  try {
    const data = req.body;
    // hashear password
    data.password = await hashPassword(data.password);

    const newBarber = new Barber(data);
    await newBarber.save();

    res.status(201).json({
      message: "Barbero registrado correctamente",
      barberId: newBarber._id,
    });
  } catch (err) {
    res.status(400).json({
      error: "No se pudo registrar el barbero",
      details: err.message,
    });
  }
};

export const getBarbers = async (req, res) => {
  try {
    const barbers = await Barber.find().select("-password -__v");

    res.status(200).json(barbers);
  } catch (err) {
    res.status(500).json({
      error: "Error obteniendo barberos",
      details: err.message,
    });
  }
};
