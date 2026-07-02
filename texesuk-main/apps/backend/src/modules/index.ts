import { Router, type Router as RouterType } from "express";
import { healthRouter } from "./health/index.js";
import { authRouter } from "./auth/index.js";

const apiRouter: RouterType = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);

export { apiRouter };
