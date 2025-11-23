import Barber from "../models/barber.model.js";
import { hashPassword } from "../utils/hash.js";

export const registerBarber = async (req, res, next) => {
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
    next();
  }
};

export const getBarbers = async (req, res, next) => {
  try {
    const barbers = await Barber.find().select("-password -__v");

    res.status(200).json(barbers);
  } catch (err) {
    next();
  }
};
