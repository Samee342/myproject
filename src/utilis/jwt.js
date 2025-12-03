import config from "../config/config.js";
import jwt from "jsonwebtoken";

function createjwt(data) {
  const token = jwt.sign(data, config.JWT_SECRET, {
    expiresIn: "1d",
  });

  return token;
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
