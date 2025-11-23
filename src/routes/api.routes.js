import { Router } from "express";
import userRouter from "./user.routes.js";
import barbersRouter from "./barbers.routes.js";

const apiRouter = Router();

apiRouter.use("/auth", userRouter);
apiRouter.use("/barbers", barbersRouter);

export default apiRouter;
