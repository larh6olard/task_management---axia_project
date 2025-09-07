import { Router } from "express";
import { body, param } from "express-validator";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  createCategory,
  listCategories,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", listCategories);

router.post(
  "/",
  [body("name").isString().isLength({ min: 1, max: 40 })],
  createCategory
);

router.delete("/:id", [param("id").isMongoId()], deleteCategory);

export default router;
