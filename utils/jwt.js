import jwt from "jsonwebtoken";

const { JWT_SECRET, JWT_EXPIRES_IN = "7d" } = process.env;

function signJwt(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function verifyJwt(token) {
  return jwt.verify(token, JWT_SECRET);
}

export { signJwt, verifyJwt };
