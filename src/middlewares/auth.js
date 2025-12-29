import cookie from "cookie";
import { verifyjwt } from "../utilis/jwt.js";

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  let authToken;
  if (authHeader) {
    const parts = authHeader.split(" ");
    if (parts.length === 2 && parts[0] === "Bearer") {
      authToken = parts[1];
    }
  }
  if (!authToken && req.headers.cookie) {
    const cookies = cookie.parse(req.headers.cookie);
    authToken = cookies.authToken; // cookie name MUST be "token"
  }

  // 3️⃣ No token
  if (!authToken) {
    return res.status(401).json({ message: "user not authenticated" });
  }

  try {
    const data = await verifyjwt(authToken);
    req.user = data; // Your JWT payload (must include roles)
    next();
  } catch (error) {
    res.status(401).send("invalid token");
  }
};

export default auth;
