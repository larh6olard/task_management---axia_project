import userModel from "../models/user.model.js";
import { verifyJwt } from "../utils/jwt.js";

async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token)
      return res.status(401).json({ message: "Authentication required" });

    const decoded = verifyJwt(token);
    const user = await userModel.findById(decoded.sub).select("_id name email");
    if (!user) return res.status(401).json({ message: "Invalid token" });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export default requireAuth;
