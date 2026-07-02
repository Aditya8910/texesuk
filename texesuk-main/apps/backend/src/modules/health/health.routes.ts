import { Router, type Router as RouterType } from "express";
import { HealthController } from "./health.controller.js";
import { validateMiddleware } from "../../core/middlewares/index.js";
import { healthQuerySchema } from "./health.schema.js";

const router: RouterType = Router();
const controller = new HealthController();

router.get("/", validateMiddleware({ query: healthQuerySchema }), controller.execute);

export { router as healthRouter };
