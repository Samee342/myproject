import cookie from "cookie";
import { verifyjwt } from "../utilis/jwt.js";

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  let authToken;
  if (authHeader && authHeader.startsWith("Bearer")) {
    authToken = authHeader.split[""][1];
  } else {
    const headerCookie = req.headers.cookie;

    if (!headerCookie) return res.status(401).send("user not authenticated");
    authToken = headerCookie.split[""][1];
  }

  try {
    const data = await verifyjwt(authtoken);
    req.user = data; // Your JWT payload (must include roles)
    next();
  } catch (error) {
    res.status(401).send("invalid token");
  }
};

export default auth;
