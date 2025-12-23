import config from "../config/config.js";
import jwt from "jsonwebtoken";

function createjwt(user) {
  const payload = {
    _id: user._id,
    email: user.email,
    roles: user.roles, // IMPORTANT
  };

  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: "1d",
  });
}

async function verifyjwt(authtoken) {
  return await new Promise((resolve, reject) => {
    jwt.verify(authtoken, config.JWT_SECRET, (error, data) => {
      if (error) return reject(error);

      return resolve(data);
    });
  });
}

export { createjwt, verifyjwt };
