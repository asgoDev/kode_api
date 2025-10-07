// src/routes/user.routes.js
import { Router } from "express";
import {
  registerUser,
  loginUser,
  welcomeMessage,
} from "../controllers/user.controller.js";

const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/welcome", welcomeMessage);

export default userRouter;
