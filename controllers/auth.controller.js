import { validationResult } from "express-validator";
import userModel from "../models/user.model.js";
import { signJwt } from "../utils/jwt.js";

async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  const { name, email, password } = req.body;

  const existing = await userModel.findOne({ email });
  if (existing)
    return res.status(409).json({ message: "Email already registered" });

  const user = await userModel.create({ name, email, password });
  const token = signJwt({ sub: user._id, email: user.email });

  res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
}

async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });

  const ok = await user.comparePassword(password);
  if (!ok)
    return res.status(401).json({ message: "Invalid email or password" });

  const token = signJwt({ sub: user._id, email: user.email });
  res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
}

async function user(req, res) {
  res.json({
    user: { id: req.user._id, name: req.user.name, email: req.user.email },
  });
}

export { register, login, user };
