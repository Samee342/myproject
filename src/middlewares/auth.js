import { verifyjwt } from "../utilis/jwt.js";

const auth = async (req, res, next) => {
  const cookie = req.headers.cookie;

  if (!cookie) return res.status(401).send("user not authenticated");

  const authtoken = cookie.split("=")[1];

  try {
    const data = await verifyjwt(authtoken);

    req.user = data;
    next();
  } catch (error) {
    res.status(401).send("invalid token");
  }
};
export default auth;
