import { validationResult } from "express-validator";
import Category from "../models/category.model.js";

async function createCategory(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  const { name } = req.body;
  const cat = await Category.create({ name, user: req.user._id });
  res.status(201).json(cat);
}

async function listCategories(req, res) {
  const cats = await Category.find({ user: req.user._id }).sort({ name: 1 });
  res.json(cats);
}

async function deleteCategory(req, res) {
  const { id } = req.params;
  const cat = await Category.findOneAndDelete({ _id: id, user: req.user._id });
  if (!cat) return res.status(404).json({ message: "Category not found" });
  res.json({ message: "Category deleted" });
}

export { createCategory, listCategories, deleteCategory };
