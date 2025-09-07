import { validationResult } from "express-validator";
import taskModel from "../models/task.model.js";
import categoryModel from "../models/category.model.js";

async function createTask(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  const { title, description, deadline, categoryId, priority } = req.body;

  let category = null;
  if (categoryId) {
    category = await categoryModel.findOne({
      _id: categoryId,
      user: req.user._id,
    });
    if (!category) return res.status(400).json({ message: "Invalid category" });
  }

  const task = await taskModel.create({
    title,
    description,
    deadline: deadline ? new Date(deadline) : undefined,
    category: category?._id,
    priority,
    user: req.user._id,
  });

  res.status(201).json(task);
}

async function listTasks(req, res) {
  const { status, categoryId, q, sort = "createdAt:desc", due } = req.query;

  const filter = { user: req.user._id };
  if (status) filter.status = status;
  if (categoryId) filter.category = categoryId;
  if (q) filter.title = { $regex: q, $options: "i" };
  if (due === "overdue") filter.deadline = { $lt: new Date(), $ne: null };

  const [sortField, sortDir] = sort.split(":");
  const tasks = await taskModel
    .find(filter)
    .populate("category", "name")
    .sort({ [sortField]: sortDir === "asc" ? 1 : -1 });

  res.json(tasks);
}

async function getTask(req, res) {
  const { id } = req.params;
  const task = await taskModel
    .findOne({ _id: id, user: req.user._id })
    .populate("category", "name");
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

async function updateTask(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  const { id } = req.params;
  const { title, description, deadline, status, categoryId, priority } =
    req.body;

  const update = {};
  if (title !== undefined) update.title = title;
  if (description !== undefined) update.description = description;
  if (deadline !== undefined)
    update.deadline = deadline ? new Date(deadline) : null;
  if (status !== undefined) update.status = status;
  if (priority !== undefined) update.priority = priority;

  if (categoryId !== undefined) {
    if (categoryId === null) update.category = null;
    else {
      const category = await Category.findOne({
        _id: categoryId,
        user: req.user._id,
      });
      if (!category)
        return res.status(400).json({ message: "Invalid category" });
      update.category = category._id;
    }
  }

  const task = await taskModel
    .findOneAndUpdate(
      { _id: id, user: req.user._id },
      { $set: update },
      { new: true }
    )
    .populate("category", "name");

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

async function deleteTask(req, res) {
  const { id } = req.params;
  const task = await taskModel.findOneAndDelete({
    _id: id,
    user: req.user._id,
  });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
}

async function toggleComplete(req, res) {
  const { id } = req.params;
  const task = await Task.findOne({ _id: id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.status = task.status === "completed" ? "pending" : "completed";
  await task.save();
  res.json(task);
}

export {
  createTask,
  listTasks,
  getTask,
  updateTask,
  deleteTask,
  toggleComplete,
};
