import { Router } from "express";
import {
  registerBarber,
  getBarbers,
} from "../controllers/barbers.controller.js";

const barbersRouter = Router();

barbersRouter.post("/", registerBarber);
barbersRouter.get("/", getBarbers);

export default barbersRouter;
