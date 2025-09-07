import { Router } from "express";
import { body, param, query } from "express-validator";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  createTask,
  listTasks,
  getTask,
  updateTask,
  deleteTask,
  toggleComplete,
} from "../controllers/task.controller.js";

const router = Router();

router.use(requireAuth);

router.get(
  "/",
  [
    query("status").optional().isIn(["pending", "completed"]),
    query("sort")
      .optional()
      .matches(/^[a-zA-Z]+:(asc|desc)$/),
    query("categoryId").optional().isMongoId(),
    query("q").optional().isString(),
    query("due").optional().isIn(["overdue"]),
  ],
  listTasks
);

router.post(
  "/",
  [
    body("title").isString().isLength({ min: 1, max: 120 }),
    body("description").optional().isString().isLength({ max: 2000 }),
    body("deadline").optional().isISO8601(),
    body("categoryId").optional().isMongoId(),
    body("priority").optional().isIn(["low", "medium", "high"]),
  ],
  createTask
);

router.get("/:id", [param("id").isMongoId()], getTask);

router.patch(
  "/:id",
  [
    param("id").isMongoId(),
    body("title").optional().isString().isLength({ min: 1, max: 120 }),
    body("description").optional().isString().isLength({ max: 2000 }),
    body("deadline")
      .optional({ nullable: true })
      .custom((v) => v === null || !isNaN(Date.parse(v))),
    body("status").optional().isIn(["pending", "completed"]),
    body("categoryId")
      .optional({ nullable: true })
      .custom((v) => v === null || /^[a-f\d]{24}$/i.test(v)),
    body("priority").optional().isIn(["low", "medium", "high"]),
  ],
  updateTask
);

router.delete("/:id", [param("id").isMongoId()], deleteTask);

router.post("/:id/toggle", [param("id").isMongoId()], toggleComplete);

export default router;
