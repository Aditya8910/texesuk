import { Router, type Router as RouterType } from "express";
import { AuthController } from "./auth.controller.js";
import { validateMiddleware } from "../../core/middlewares/index.js";
import { authenticateMiddleware } from "../../core/middlewares/authenticate.middleware.js";
import { registerSchema, loginSchema, changePasswordSchema } from "./auth.schema.js";

const router: RouterType = Router();
const controller = new AuthController();

// Public routes
router.post("/register", validateMiddleware({ body: registerSchema }), controller.execute);
router.post("/login", validateMiddleware({ body: loginSchema }), controller.execute);
router.post("/refresh", controller.execute);

// Protected routes
router.post("/logout", authenticateMiddleware, controller.execute);
router.get("/me", authenticateMiddleware, controller.execute);
router.post(
  "/change-password",
  authenticateMiddleware,
  validateMiddleware({ body: changePasswordSchema }),
  controller.execute,
);

export { router as authRouter };
