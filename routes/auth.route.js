import { Router } from "express";
import { body } from "express-validator";
import { register, login, user } from "../controllers/auth.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  [
    body("name").isString().isLength({ min: 2, max: 60 }),
    body("email").isEmail().normalizeEmail(),
    body("password")
      .isStrongPassword()
      .withMessage("Password must be strong (min length 8, mixed chars)"),
  ],
  register
);

router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isString().isLength({ min: 1 }),
  ],
  login
);

router.get("/user", requireAuth, user);

export default router;
