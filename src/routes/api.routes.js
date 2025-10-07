import { Router } from "express";
import userRouter from "./user.routes.js";

const apiRouter = Router();

apiRouter.use("/auth", userRouter);

export default apiRouter;
